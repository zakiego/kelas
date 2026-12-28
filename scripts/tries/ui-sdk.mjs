// Other answers to the steps of Learn ui-sdk. Every right one has to pass and every
// wrong one has to be refused.
export default {
  "ui-sdk/compose step 2": {
    right: [
      'return <Input aria-label="Search" value={query} onValueChange={(next) => setQuery(next)} />',
      'return <Input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />',
      "return <Input aria-label={'Search'} value={query} onValueChange={(next: string) => setQuery(next)} />",
      "return (\n  <label>\n    Search\n    <Input value={query} onValueChange={setQuery} />\n  </label>\n)",
      'return (\n  <div>\n    <Input value={query} onValueChange={setQuery} aria-label="Search" />\n    <p>{query}</p>\n  </div>\n)',
    ],
    wrong: [
      "return <Input value={query} onValueChange={setQuery} />",
      'return <Input value={query} aria-label="Search" />',
      'return <Input onValueChange={() => {}} aria-label="Search" />',
      'return <Input defaultValue={query} aria-label="Search" />',
      'return <Input onValueChange={setQuery} aria-label="Search" />',
      'return <Input defaultValue={query} onValueChange={setQuery} aria-label="Search" />',
      'return <Input value="" onValueChange={setQuery} aria-label="Search" />',
      'return <Input value={query} onValueChange={setQuery()} aria-label="Search" />',
      'return <p aria-label="Search">{query}</p>',
      '<Input value={query} onValueChange={setQuery} aria-label="Search" />',
    ],
  },
  "ui-sdk/control step 3": {
    right: [
      "return <Switch checked={on} onCheckedChange={(next) => setOn(next)}><SwitchThumb /></Switch>",
      "return (\n  <Switch checked={on} onCheckedChange={() => setOn(!on)}>\n    <SwitchThumb />\n  </Switch>\n)",
      "return (\n  <Switch checked={on} onClick={() => setOn(!on)}>\n    <SwitchThumb />\n  </Switch>\n)",
      'return (\n  <label>\n    Alerts\n    <Switch checked={on} onCheckedChange={(next: boolean) => setOn(next)}>\n      <SwitchThumb className="block" />\n    </Switch>\n  </label>\n)',
    ],
    wrong: [
      "return <Switch checked={on} onCheckedChange={setOn} />",
      "return <Switch checked={on}><SwitchThumb /></Switch>",
      "return <Switch defaultChecked><SwitchThumb /></Switch>",
      "return <Switch onCheckedChange={setOn}><SwitchThumb /></Switch>",
      "return <Switch defaultChecked={on} onCheckedChange={setOn}><SwitchThumb /></Switch>",
      "return <Switch checked={!on} onCheckedChange={setOn}><SwitchThumb /></Switch>",
      "return <Switch checked onCheckedChange={setOn}><SwitchThumb /></Switch>",
      "return <SwitchThumb />",
    ],
  },
  "ui-sdk/dialog step 3": {
    right: [
      "<Dialog open={open} onOpenChange={(next) => setOpen(next)}>",
      "<Dialog\n  onOpenChange={(next: boolean) => {\n    setOpen(next)\n  }}\n  open={open}\n>",
      "<Dialog open={open} onOpenChange={() => setOpen(!open)}>",
    ],
    wrong: [
      "<Dialog>",
      "<Dialog open={open}>",
      "<Dialog onOpenChange={setOpen}>",
      "<Dialog defaultOpen={open} onOpenChange={setOpen}>",
      "<Dialog open onOpenChange={setOpen}>",
      "<Dialog open={open} onOpenChange={() => setOpen(true)}>",
      "<Dialog open={!open} onOpenChange={setOpen}>",
    ],
  },
  "ui-sdk/style step 2": {
    right: [
      'return <DialogTrigger className="data-open:bg-gray-100 bg-white">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-white data-[open]:bg-gray-100">Share</DialogTrigger>',
      'return <DialogTrigger className="data-open:bg-gray-100 not-data-open:bg-white">Share</DialogTrigger>',
      'return <DialogTrigger className={(state) => (state.open ? "bg-gray-100" : "bg-white")}>Share</DialogTrigger>',
      'return <DialogTrigger className="rounded px-3 bg-white hover:bg-gray-200 data-open:bg-gray-100">Share</DialogTrigger>',
    ],
    wrong: [
      'return <DialogTrigger className="bg-white bg-gray-100">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-white open:bg-gray-100">Share</DialogTrigger>',
      // The real trigger only says aria-haspopup.
      'return <DialogTrigger className="bg-white aria-expanded:bg-gray-100">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-white data-checked:bg-gray-100">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-white hover:bg-gray-100">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-gray-100 data-open:bg-white">Share</DialogTrigger>',
      'return <DialogTrigger className="bg-white data-open:bg-gray-100"></DialogTrigger>',
      'return <DialogTrigger className="bg-white">Share</DialogTrigger>',
    ],
  },
  "ui-sdk/names step 2": {
    right: [
      'return <DialogClose aria-label="Close"><XIcon /></DialogClose>',
      'return <DialogClose><XIcon aria-hidden /><span className="sr-only">Close</span></DialogClose>',
      'return <DialogClose title="Close"><XIcon aria-hidden="true" /></DialogClose>',
      'return <DialogClose aria-label="Close" className="p-2"><XIcon size={16} /></DialogClose>',
    ],
    wrong: [
      "return <DialogClose><XIcon /></DialogClose>",
      "return <DialogClose>Close</DialogClose>",
      'return <DialogClose aria-label="Close" />',
      'return <DialogClose aria-label="Close">Close <XIcon /></DialogClose>',
      'return <DialogClose aria-label="X"><XIcon aria-hidden="true" /></DialogClose>',
      "return <XIcon />",
    ],
  },
  "ui-sdk/checkpoint-basic step 2": {
    right: [
      'return (\n  <label>\n    <span className="sr-only">Email me</span>\n    <Switch checked={on} onCheckedChange={setOn}>\n      <SwitchThumb />\n    </Switch>\n  </label>\n)',
      'return <Switch aria-label="Email me" checked={on} onCheckedChange={(next) => setOn(next)}><SwitchThumb /></Switch>',
      'return (\n  <Switch aria-label="Email me" checked={on} onCheckedChange={() => setOn((was) => !was)}>\n    <SwitchThumb />\n  </Switch>\n)',
    ],
    wrong: [
      "return <Switch checked={on} onCheckedChange={setOn}><SwitchThumb /></Switch>",
      'return <Switch aria-label="Email me" checked={on} onCheckedChange={setOn} />',
      'return <Switch aria-label="Email me" checked={on}><SwitchThumb /></Switch>',
      'return <Switch onCheckedChange={setOn} aria-label="Email me"><SwitchThumb /></Switch>',
      'return <Switch defaultChecked={on} onCheckedChange={setOn} aria-label="Email me"><SwitchThumb /></Switch>',
      'return <Switch aria-label="Email me" defaultChecked={false}><SwitchThumb /></Switch>',
      'return <Switch aria-label="Email" checked={on} onCheckedChange={setOn}><SwitchThumb /></Switch>',
    ],
  },
  "ui-sdk/checkpoint-basic step 3": {
    right: [
      '<Dialog onOpenChange={(next) => setOpen(next)} open={open}>\n  <DialogTrigger className="data-open:bg-gray-100 bg-white">Settings</DialogTrigger>',
      '<Dialog open={open} onOpenChange={setOpen}>\n  <DialogTrigger className={open ? "bg-gray-100" : "bg-white"}>Settings</DialogTrigger>',
    ],
    wrong: [
      '<Dialog>\n  <DialogTrigger className="bg-white data-open:bg-gray-100">Settings</DialogTrigger>',
      '<Dialog open={open}>\n  <DialogTrigger className="bg-white data-open:bg-gray-100">Settings</DialogTrigger>',
      '<Dialog open={open} onOpenChange={setOpen}>\n  <DialogTrigger className="bg-white">Settings</DialogTrigger>',
      '<Dialog open={open} onOpenChange={setOpen}>\n  <DialogTrigger className="bg-white data-open:bg-gray-100">Open</DialogTrigger>',
      '<Dialog open={open} onOpenChange={setOpen}>\n  <DialogTrigger className="bg-white data-open:bg-gray-100" />',
      "<Dialog open={open} onOpenChange={setOpen}>",
    ],
  },
  "ui-sdk/checkpoint-basic step 4": {
    right: [
      '<DialogClose aria-label="Close settings"><XIcon /></DialogClose>\n<DialogTitle>Settings</DialogTitle>',
      '<DialogTitle className="text-lg">Settings</DialogTitle>\n<DialogClose><XIcon /><span className="sr-only">Close settings</span></DialogClose>',
    ],
    wrong: [
      '<DialogTitle>Settings</DialogTitle>\n<DialogClose aria-label="Close"><XIcon /></DialogClose>',
      "<DialogTitle>Settings</DialogTitle>\n<DialogClose><XIcon /></DialogClose>",
      "<DialogTitle>Settings</DialogTitle>",
      '<DialogClose aria-label="Close settings"><XIcon /></DialogClose>',
      '<DialogTitle>Settings</DialogTitle>\n<DialogClose aria-label="Close settings">X</DialogClose>',
      '<h2>Settings</h2>\n<DialogClose aria-label="Close settings"><XIcon /></DialogClose>',
    ],
  },
}
