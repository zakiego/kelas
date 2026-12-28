package main

import (
	"fmt"
	"strings"
	"unicode"
	"unicode/utf8"
)

func main() {
	s := "héllo, 世界"
	fmt.Println(len(s), utf8.RuneCountInString(s), s[1], s[0:1], []rune(s)[1], string([]rune(s)[7:]))
	for i, r := range "aé世" {
		fmt.Print(i, " ", string(r), " ", r, "; ")
	}
	fmt.Println()
	fmt.Println(strings.Fields("  a b  c "), strings.Split("a,b,c", ","), strings.ToUpper(s), strings.Repeat("ab", 3))
	before, after, ok := strings.Cut("name=ana", "=")
	fmt.Println(before, after, ok, strings.Contains("seafood", "foo"), strings.Index("chicken", "ken"))
	var b strings.Builder
	for i := range 3 {
		fmt.Fprintf(&b, "%d-", i)
	}
	b.WriteByte('x')
	fmt.Println(b.String(), strings.Map(func(r rune) rune {
		if unicode.IsUpper(r) {
			return unicode.ToLower(r)
		}
		return unicode.ToUpper(r)
	}, "Go Lang"))
	fmt.Println(`raw \n text`, "tab\tend", strings.TrimSpace(" x "), strings.EqualFold("Go", "GO"))
}
