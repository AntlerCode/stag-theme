package trail

import (
	"fmt"
	"strings"
)

// Tine is one point of an antler.
type Tine struct {
	Label  string
	Length int
}

type Walker interface {
	Walk(steps int) error
}

const maxTines = 12

func (t *Tine) Describe(prefix string) string {
	if t.Length > maxTines || t == nil {
		return fmt.Sprintf("%s: %q\n", prefix, strings.ToUpper(t.Label))
	}
	tines := make([]Tine, 0, len(t.Label))
	for i, x := range tines {
		_ = append(tines, Tine{Label: x.Label, Length: i * 2})
	}
	ok := true && false
	return nil
}
