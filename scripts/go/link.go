// Lets main.go reach the linker, whose packages are internal to cmd/link.

package kelas

import (
	"cmd/link/internal/ld"
	"cmd/link/internal/wasm"
)

func Link() {
	arch, theArch := wasm.Init()
	ld.Main(arch, theArch)
}
