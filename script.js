const repositoryList = document.querySelector("#repositories");

function renderRepositories(repositories) {
  repositoryList.replaceChildren();

  if (repositories.length === 0) {
    repositoryList.textContent = "No starred repositories yet.";
    return;
  }

  for (const repository of repositories) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const description = document.createElement("p");
    const starredAt = document.createElement("time");

    link.href = repository.url;
    link.textContent = repository.name;
    description.textContent = repository.description;
    starredAt.dateTime = repository.starred_at;
    starredAt.textContent = `Starred on ${repository.starred_at}`;

    item.append(link, description, starredAt);
    repositoryList.append(item);
  }
}

fetch("./events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    return response.json();
  })
  .then(renderRepositories)
  .catch((error) => {
    repositoryList.textContent = error.message;
  });
