package services

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/config"
)

type Services struct {
	Company Company
}

type Company struct {
	Name        string   `json:"name"`
	BRN         string   `json:"brn"`
	Email       string   `json:"email"`
	Address     []string `json:"address"`
	Established int      `json:"established"`
}

func New(env *config.Env, app *laravel.App) Services {
	return Services{
		Company: Company{
			Name:  "Slipa Dev Studio",
			BRN:   "202603327757 (RA0142280-H)",
			Email: env.String("COMPANY_EMAIL", "mail@slipa.dev"),
			Address: []string{
				"C1 Kuarters PKPP Agro Bukit Serdang",
				"KM 4 Jalan Selendang",
				"26800 Kuala Rompin",
				"Pahang, Malaysia",
			},
			Established: 2026,
		},
	}
}

func From(ctx context.Context) *Services {
	return laravel.ServicesOf[*Services](ctx)
}
