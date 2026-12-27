import { useWords } from "@/i18n"
import { words } from "./figures/words/shop"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"
import {
  Cover,
  COVERS,
  ink,
  Parcel,
  PEOPLE,
  Photo,
  Plank,
  Room,
  Shopper,
  Slip,
  Tag,
  Tortoise,
  type Customer,
} from "./shop-world"

// The first orders of the lesson's own table: number 2 is for customer 3.
const ORDERS: Customer[] = [1, 3, 1, 2]
const IDS: Customer[] = [1, 2, 3, 4]

// Photos: a join is a photo of every parcel with its owner. Whoever has two parcels is
// in two photos, and whoever has none isn't in any.
function PhotosScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 318] : [320, 408]
  const floor = wide ? 250 : 262
  const line = 26
  const column = (i: number) => (wide ? 190 + i * 98 : 44 + i * 77)
  const shopper = (id: number): Point => [column(id - 1), floor - 8]
  // First they're all on one pile, where they don't stand next to anyone.
  const pile = (i: number): Point => [
    (wide ? 566 : 196) + (i % 2) * 40,
    (wide ? 296 : 392) - Math.floor(i / 2) * 30,
  ]
  // Then each one is with its owner, a second one on top of the first.
  const owned = (i: number): Point => {
    const [x, y] = shopper(ORDERS[i])
    const before = ORDERS.slice(0, i).filter((id) => id === ORDERS[i]).length
    return [x + 28, y - before * 30]
  }
  const photo = (i: number): Point => [column(i), line + 9]
  const taken = [0, 1, 4, 4][at]
  const camera: Point = wide ? [74, 302] : [58, 398]

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <path
        d={`M${wide ? 150 : 0} ${line - 6}Q${wide ? 400 : 160} ${line + 14} ${w} ${line - 6}`}
        fill="none"
        stroke={ink.paper}
        strokeWidth={2}
      />
      {ORDERS.map((id, i) => {
        const hung = i < taken
        const fresh = hung && (at === 1 || (at === 2 && i > 0))
        const delay = fresh ? (at === 1 ? 900 : 500 + (i - 1) * 420) : 0
        return (
          <Move
            key={i}
            to={photo(i)}
            show={hung}
            scale={hung ? 1 : 0.4}
            delay={delay}
            ms={360}
            ease="pop"
          >
            <Photo id={id} order={i + 1} />
          </Move>
        )
      })}
      {IDS.map((id) => {
        const called = at === 1 && id === 1
        const left = at === 3 && id === 4
        const [x, y] = shopper(id)
        return (
          <g key={id}>
            <Move to={[x, y - 100]} show={left} ms={300}>
              <path
                d="M-30-14H30V6H6L0 13-6 6H-30Z"
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <Label at={[0, 1]} size={14} fill={ink.red}>
                ?
              </Label>
            </Move>
            <Move
              to={[x, y]}
              via={called ? hop([x, y], [x, y], 14) : undefined}
            >
              <Shopper
                id={id}
                mood={left ? "sad" : called || at > 1 ? "happy" : "calm"}
                left={called ? 128 : 8}
                eyes={left ? -0.6 : 0}
              />
            </Move>
            <Label
              at={[x, floor + 17]}
              size={12}
              fill={left ? ink.red : ink.dark}
            >
              {PEOPLE[id].name}
            </Label>
          </g>
        )
      })}
      {ORDERS.map((id, i) => {
        const given = i < taken
        const moves = given && (at === 1 || (at === 2 && i > 0))
        return (
          <Move
            key={i}
            to={given ? owned(i) : pile(i)}
            via={moves ? hop(pile(i), owned(i), 40) : undefined}
            delay={at === 2 && moves ? (i - 1) * 420 : 0}
            ms={600}
          >
            <Parcel to={id} />
          </Move>
        )
      })}
      <g transform={`translate(${camera.join()})`}>
        <Tortoise
          mood={at === 0 ? "calm" : "happy"}
          eyes={0.8}
          right={-112}
          left={16}
          inRight={
            <g transform="translate(4 -4)">
              <rect
                x={-13}
                y={-9}
                width={27}
                height={19}
                rx={3}
                fill={ink.dark}
              />
              <rect x={-6} y={-13} width={9} height={5} fill={ink.dark} />
              <circle cx={2} r={6.5} fill={ink.paper} />
              <circle cx={2} r={3.6} fill={ink.teal} />
            </g>
          }
        />
      </g>
      {wide && (
        <g transform="translate(74 132)">
          <Slip w={132} lines={["customers.id", " = customer_id"]} />
        </g>
      )}
    </>
  )
}

export function PhotosFigure() {
  return (
    <SceneFigure
      scene={PhotosScene}
      narrow={[320, 408]}
      wide={[640, 318]}
      text={useWords(words).photos}
    />
  )
}

const BOOKS = [
  { title: "Emma", price: 8 },
  { title: "Dracula", price: 12 },
  { title: "Persuasion", price: 9 },
  { title: "Moby Dick", price: 15 },
  { title: "Frankenstein", price: 12 },
  { title: "Walden", price: 7 },
]
const NEW = 10

// Price stamp: the tortoise puts a new price on every book the note points at. Without
// its second line that's all of them.
function PriceStampScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 296] : [320, 432]
  const across = wide ? 6 : 3
  const spot = (i: number): Point => [
    (wide ? 82 : 62) + (i % across) * (wide ? 95 : 98),
    (wide ? 124 : 112) + Math.floor(i / across) * 134,
  ]
  const floor = wide ? 212 : 332
  const clerk: Point = wide ? [214, 284] : [62, 420]
  const note: Point = wide ? [352, 218] : [210, 342]

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      {Array.from({ length: 6 / across }, (_, row) => (
        <Plank
          key={row}
          from={[wide ? 34 : 14, spot(row * across)[1]]}
          to={w - (wide ? 34 : 14)}
        />
      ))}
      {BOOKS.map((book, i) => {
        const [x, y] = spot(i)
        const picked = i === 2
        const changed = picked ? at > 0 : at > 1
        const delay = at === 1 && picked ? 400 : at === 2 ? 500 + i * 130 : 0
        return (
          <g key={book.title} transform={`translate(${x} ${y})`}>
            <Move to={[0, 0]} show={at === 1 && picked} ms={200}>
              <rect
                x={-41}
                y={-95}
                width={82}
                height={134}
                rx={8}
                fill={ink.sun}
              />
            </Move>
            <Cover
              title={book.title}
              id={i + 1}
              color={COVERS[i]}
              mood={at === 2 ? "oh" : at === 1 && picked ? "happy" : "calm"}
              delay={delay}
            />
            <Plank from={[-41, 0]} to={41} />
            <g transform="translate(0 8)">
              <Tag
                price={book.price}
                next={NEW}
                changed={changed}
                delay={delay}
              />
            </g>
          </g>
        )
      })}
      <g transform={`translate(${clerk.join()})`}>
        <Tortoise
          eyes={at === 0 ? 0.9 : 0.4}
          right={at === 0 ? -40 : -128}
          left={16}
          delay={at > 0 ? 150 : 0}
          inRight={
            <g transform="translate(5 -5)">
              <rect x={-3.5} y={-10} width={7} height={13} fill={ink.wood} />
              <circle cy={-12} r={6} fill={ink.wood} />
              <rect
                x={-13}
                y={2}
                width={26}
                height={9}
                rx={2}
                fill={ink.apron}
                stroke={ink.dark}
                strokeWidth={1.8}
              />
            </g>
          }
        />
      </g>
      <g transform={`translate(${note.join()})`}>
        <Move
          to={at === 2 ? [wide ? 172 : 8, wide ? 28 : 52] : [0, 42]}
          turn={at === 2 ? 6 : 0}
          ms={600}
        >
          <Slip w={150} lines={["WHERE id = 3"]} />
        </Move>
        <Slip w={150} lines={["UPDATE books", "SET price = 10"]} />
      </g>
    </>
  )
}

export function PriceStampFigure() {
  return (
    <SceneFigure
      scene={PriceStampScene}
      narrow={[320, 432]}
      wide={[640, 296]}
      text={useWords(words)["price-stamp"]}
    />
  )
}
