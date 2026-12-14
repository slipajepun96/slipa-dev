package feature_test

import (
	"testing"

	"app/tests"
)

func TestTheHomePageRendersCompanyDetails(t *testing.T) {
	client := tests.New(t)

	client.Get("/").
		AssertOK().
		AssertInertia("Home").
		AssertProp("company.brn", "202603327757 (RA0142280-H)").
		AssertProp("company.email", "mail@slipa.dev")
}
