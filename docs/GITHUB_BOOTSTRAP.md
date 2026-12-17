# GitHub repository bootstrap

## Target

- Owner: `miccigld-creator`
- Repository: `rioplatense-spanish`
- Visibility: **Private**
- Branch: **`main` only**
- Initial repository state: **empty** (do not initialize with a README, license, or `.gitignore`)

The connected GitHub tool can read repositories and write commits/files inside an existing repository, but it does not expose a create-repository operation. The repository therefore has to be created once in GitHub's web interface.

## 1. Create the empty repository

In GitHub, sign in as `miccigld-creator`, choose **New repository**, enter `rioplatense-spanish`, choose **Private**, and leave all initialize options unchecked. Create the repository.

Do not select or reuse `axinit-site` or any other existing repository.

## 2. Push the prepared Git history from Windows

Download `rioplatense-spanish-main.bundle` from the project handoff. Then run PowerShell, replacing the download path if necessary:

```powershell
git clone "$HOME\Downloads\rioplatense-spanish-main.bundle" "C:\Projects\rioplatense-spanish"
Set-Location "C:\Projects\rioplatense-spanish"
git branch --show-current
git log --oneline -3
git remote add origin "https://github.com/miccigld-creator/rioplatense-spanish.git"
git push -u origin main
```

The branch command must print `main`. The push creates the initial remote history and sets `main` as the upstream branch. Git Credential Manager may open a browser for GitHub authorization.

## 3. Generate and commit the dependency lockfile

The build environment used to prepare this project could not resolve `registry.npmjs.org` (`EAI_AGAIN`), so no `package-lock.json` could be generated here. On the Windows machine with npm registry access:

```powershell
npm install
npm test
npm run build
git status --short
git add package-lock.json
git commit -m "Add npm dependency lockfile"
git push
```

After `package-lock.json` is committed, change the dependency-install step in `.github/workflows/ci.yml` from `npm install` to `npm ci`, then commit and push that change. Future local setup should also use `npm ci`.

## 4. Verify the remote source of truth

```powershell
git status --short --branch
git branch -r
git log --oneline --decorate -5
```

Expected: clean working tree, `origin/main`, and local `main` tracking `origin/main`. Do not create additional branches.

## 5. New conversation handoff

Start the next conversation with the repository URL and this instruction:

> Treat GitHub `miccigld-creator/rioplatense-spanish`, branch `main`, as the source of truth. Read `AGENTS.md`, `README.md`, and `docs/PROJECT_STATE.md` first. Inspect the current commit and working tree before editing. Preserve the one-branch policy and update the handoff documentation at the end.
