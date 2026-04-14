# Initialize package json

```
pnpm init
```

# Install TS and TSX as devDependacies

```
pnpm add typescript tsx 

or

npm install typescript tsx
```

# Generate a tsconfig.json file //compile options

```
pnpm tsc --init

or
 
npm tsx --init
```

# Set Script command

```
"scripts": {
    "dev":"tsx watch ./src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
```
