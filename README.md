# code-mj12.github.io

Portfolio of **Majid Ahmad Khan**, Machine Learning Engineer in Munich.
Live at <https://code-mj12.github.io>.

Built on [GitProfile](https://github.com/arifszn/gitprofile) (MIT). The name, location and repository cards are
read live from the GitHub profile `code-mj12`, so new stars and repository descriptions show up without a rebuild.

## Editing the site

Everything is in [`gitprofile.config.ts`](gitprofile.config.ts). Edit it on GitHub (pencil icon), commit to `main`,
and GitHub Actions publishes the new version in about a minute.

| What                       | Where in the config                       |
| -------------------------- | ----------------------------------------- |
| Line under the name        | `bio`                                     |
| About text and key numbers | `about`                                   |
| Jobs and their highlights  | `experiences`                             |
| Featured projects          | `projects.external.projects`              |
| Repositories listed        | `projects.github.manual.projects`         |
| Photo                      | put it in `public/`, then set `avatarUrl` |
| CV download                | replace `public/Majid_Ahmad_Khan_CV.pdf`  |

Facts must match `dossier/facts.yaml` in the CV folder. No phone number on the public site.

## Running it locally

```shell
npm ci
npm run dev
```

## Changes to the template

About card with key numbers, highlights under each job, tags and optional links on featured projects, and config
options for the avatar and bio.

## License

MIT. The template is copyright Ariful Alam, see [LICENSE](LICENSE).
