// The Go tools Kelas serves, in one program: the compiler, the linker and gofmt.
// It takes the place of cmd/compile/main.go while building, see build.mjs. Only the
// WebAssembly target is in it.

package main

import (
	"cmd/compile/internal/base"
	"cmd/compile/internal/gc"
	"cmd/compile/internal/wasm"
	"cmd/link/kelas"
	"flag"
	"fmt"
	"go/format"
	"internal/buildcfg"
	"io"
	"log"
	"os"
)

func main() {
	log.SetFlags(0)
	switch os.Args[0] {
	case "compile":
		// The linker made its flags in the shared set already.
		flag.CommandLine = flag.NewFlagSet("compile", flag.ExitOnError)
		log.SetPrefix("compile: ")
		buildcfg.Check()
		gc.Main(wasm.Init)
		base.Exit(0)
	case "link":
		buildcfg.Check()
		kelas.Link()
	case "gofmt":
		src, err := io.ReadAll(os.Stdin)
		if err == nil {
			src, err = format.Source(src)
		}
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(2)
		}
		os.Stdout.Write(src)
	}
}
