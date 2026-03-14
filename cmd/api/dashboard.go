package main

import (
	"fmt"
	"net/http"
)

func (app *application) dashBoard(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintf(w, `
		<html>
			<head>
				<title>ZarafeMarket Backend Dashboard</title>
			</head>
			<body>
				<h2>Dashboard</h2>
				<ul>
					<li><a href="/v1/healthcheck">healthcheck (JSON)</a></li>
					<li><a href="/v1/users?page=1">/v1/users (JSON, paginated)</a></li>
					<li><a href="/v1/supports?page=1">/v1/supports (JSON, paginated)</a></li>
					<li><a href="/ui/index.html">Frontend JSON viewer</a></li>
				</ul>
			</body>
		</html>
	`)
}
