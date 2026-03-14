function prettyPrint(element, data) {
  if (!element) return;
  element.classList.remove("error");
  element.textContent = JSON.stringify(data, null, 2);
}

function showError(element, message, error) {
  if (!element) return;
  element.classList.add("error");
  const details = error ? `\n\nDetails: ${error}` : "";
  element.textContent = `${message}${details}`;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  const text = await response.text();
  let parsed;
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch (err) {
    throw new Error(`Failed to parse JSON from ${url}: ${err}`);
  }

  if (!response.ok) {
    const message = parsed.error || response.statusText || "Request failed";
    const error = new Error(message);
    error.status = response.status;
    error.body = parsed;
    throw error;
  }

  return parsed;
}

document.addEventListener("DOMContentLoaded", () => {
  // /v1/users
  let usersPage = 1;
  const usersOutput = document.getElementById("users-output");
  const usersPageLabel = document.getElementById("users-page-label");
  const usersPrev = document.getElementById("users-prev");
  const usersNext = document.getElementById("users-next");

  async function loadUsers(page) {
    usersPrev.disabled = true;
    usersNext.disabled = true;
    usersPageLabel.textContent = `Page: ${page}`;
    usersOutput.textContent = "Loading…";
    try {
      const data = await fetchJson(`/v1/users?page=${page}`);
      usersPage = data.page || page;
      usersPageLabel.textContent = `Page: ${usersPage}`;
      prettyPrint(usersOutput, data);
      usersPrev.disabled = usersPage <= 1;
      usersNext.disabled = false;
    } catch (err) {
      showError(
        usersOutput,
        `Error loading /v1/users?page=${page}`,
        err.message || String(err),
      );
      usersPrev.disabled = usersPage <= 1;
      usersNext.disabled = false;
    }
  }

  usersPrev?.addEventListener("click", () => {
    if (usersPage > 1) {
      loadUsers(usersPage - 1);
    }
  });

  usersNext?.addEventListener("click", () => {
    loadUsers(usersPage + 1);
  });

  // /v1/supports
  let supportsPage = 1;
  const supportsOutput = document.getElementById("supports-output");
  const supportsPageLabel = document.getElementById("supports-page-label");
  const supportsPrev = document.getElementById("supports-prev");
  const supportsNext = document.getElementById("supports-next");

  async function loadSupports(page) {
    supportsPrev.disabled = true;
    supportsNext.disabled = true;
    supportsPageLabel.textContent = `Page: ${page}`;
    supportsOutput.textContent = "Loading…";
    try {
      const data = await fetchJson(`/v1/supports?page=${page}`);
      supportsPage = data.page || page;
      supportsPageLabel.textContent = `Page: ${supportsPage}`;
      prettyPrint(supportsOutput, data);
      supportsPrev.disabled = supportsPage <= 1;
      supportsNext.disabled = false;
    } catch (err) {
      showError(
        supportsOutput,
        `Error loading /v1/supports?page=${page}`,
        err.message || String(err),
      );
      supportsPrev.disabled = supportsPage <= 1;
      supportsNext.disabled = false;
    }
  }

  supportsPrev?.addEventListener("click", () => {
    if (supportsPage > 1) {
      loadSupports(supportsPage - 1);
    }
  });

  supportsNext?.addEventListener("click", () => {
    loadSupports(supportsPage + 1);
  });

  // /v1/users/:id/page
  const userPageForm = document.getElementById("user-page-form");
  const userIdInput = document.getElementById("user-id-input");
  const userPageOutput = document.getElementById("user-page-output");

  userPageForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const id = Number(userIdInput.value);
    if (!id || id < 1) {
      showError(userPageOutput, "Please enter a valid user ID (>= 1).");
      return;
    }
    userPageOutput.textContent = "Loading…";
    fetchJson(`/v1/users/${id}/page`)
      .then((data) => {
        prettyPrint(userPageOutput, data);
      })
      .catch((err) => {
        showError(
          userPageOutput,
          `/v1/users/${id}/page returned an error`,
          err.message || String(err),
        );
      });
  });

  // /v1/supports/:id/page
  const supportPageForm = document.getElementById("support-page-form");
  const supportIdInput = document.getElementById("support-id-input");
  const supportPageOutput = document.getElementById("support-page-output");

  supportPageForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const id = Number(supportIdInput.value);
    if (!id || id < 1) {
      showError(supportPageOutput, "Please enter a valid support ID (>= 1).");
      return;
    }
    supportPageOutput.textContent = "Loading…";
    fetchJson(`/v1/supports/${id}/page`)
      .then((data) => {
        prettyPrint(supportPageOutput, data);
      })
      .catch((err) => {
        showError(
          supportPageOutput,
          `/v1/supports/${id}/page returned an error`,
          err.message || String(err),
        );
      });
  });
});

