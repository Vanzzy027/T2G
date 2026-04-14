Check Node and Npm version

node -v and npm -v

Install the LTS version of Node.js:

```
pnpm env use --global lts
```

Install Node.js v22:

```
pnpm env use --global 22
```

Installs the specified version(s) of Node.js without activating them as the current version.

```
pnpm env add --global lts 20
```

Remove node

```
pnpm env remove --global 14.0.0
```

List Node.js versions available locally or remotely.

```
pnpm env list  or pnpm env list --remote
```

Switch to a specific version

```
pnpm env use --global 22.20.0
```

Initializing package.json file

```
pnpm init
```

Installing Typescript

```
pnpm add typescript -D
```

Initialize ts config

```
pnpm tsc --init
```

Transipiling ts code to js code

```
pnpm tsc or pnpm run build
```
