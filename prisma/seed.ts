import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice',
      posts: {
        create: [
          {
            title: 'My First Horror Story',
            slug: 'my-first-horror-story',
            type: 'HORROR',
            summary: 'A spooky tale.',
            body: 'It was a dark and stormy night...',
            status: 'PUBLISHED'
          },
          {
            title: 'True Crime: The Missing Sock',
            slug: 'missing-sock',
            type: 'TRUE_CRIME',
            summary: 'Where did it go?',
            body: 'Investigating the dryer.',
            status: 'DRAFT'
          },
        ],
      },
    },
  })
  console.log({ user })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
