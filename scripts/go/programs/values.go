package main

import (
	"fmt"
	"math"
	"strconv"
)

type Celsius float64

func (c Celsius) String() string { return fmt.Sprintf("%.1f°C", float64(c)) }

const (
	Small = iota
	Medium
	Large
)

func main() {
	fmt.Println(7/2, -7/2, 7%3, -7%3, 7/2.0, 1<<10, 0x1f, 1_000_000)
	fmt.Println(0.1+0.2, 1.0, 1e21, float32(0.1), math.Sqrt(2), math.Inf(1), math.NaN())
	var i8 int8 = 127
	i8++
	big, f := uint8(200), 3.99
	fmt.Println(i8, big+100, int(f), int(-f), Medium, Large)
	fmt.Println(Celsius(21.55), []Celsius{1, 2}, string(rune(65)), strconv.Itoa(97))
	n, err := strconv.Atoi("12a")
	fmt.Println(n, err)
	fmt.Printf("%v|%+v|%#v|%T|%q|%5d|%-5d|%05d|%x|%8.3f|%t|%c|%U|%%|%p\n", 1, struct{ A int }{1}, []string{"a"}, 1.5, "hi", 42, 42, 42, 255, 3.14159, true, 'é', 'é', nil)
	fmt.Printf("%d %s\n", "text", 5)
	fmt.Println(min(3, 1, 2), max(2.5, 1))
	var p *int
	var e error
	var m map[string]int
	var s []int
	fmt.Println(p, e, m, s, s == nil, len(m), m["x"])
}
