### Setup a basic nextjs project with prisma setup.

1. INSTALL PRISMA SETUP

```typescript
npm i prisma
npx prisma init
```

1. Create some models

```typescript
npx prisma migrate dev --name init_schema
npx prisma generate
```

npx prisma generate will generate a generated folder inside app folder

now create a lib folder and a db.ts folder

```typescript
//db.ts

import { PrismaClient } from "@/app/generated/prisma/client";

import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prismaClientSingleton = () => {
  return new PrismaClient({
    adapter: adapter,
  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;
if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;
```

Also run these commands

```typescript
npm i @prisma/adapter-pg
npm i @prisma/client
```

Now access it anywhere like this

```typescript
import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const data = await req.json();

  await prisma.user.create({
    data: {
      username: data.username,
      password: data.password,
    },
  });

  return NextResponse.json({
    data,
    message: "You have hit the Signup endpoint",
  });
};
```
