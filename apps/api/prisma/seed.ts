import { PrismaClient, TripRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: { email: 'alice@example.com', name: 'Alice Traveler', avatarUrl: null },
  });

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: { email: 'bob@example.com', name: 'Bob Explorer', avatarUrl: null },
  });

  const trip = await prisma.trip.create({
    data: {
      ownerId: alice.id,
      title: 'Barcelona Getaway',
      description: 'Tapas and Gaudí',
      startDate: new Date('2025-11-10'),
      endDate: new Date('2025-11-16'),
      members: {
        create: [
          { userId: alice.id, role: TripRole.owner },
          { userId: bob.id, role: TripRole.editor },
        ],
      },
      itinerary: {
        create: [
          { date: new Date('2025-11-11'), title: 'Sagrada Família tour' },
          { date: new Date('2025-11-12'), title: 'Barceloneta beach' },
        ],
      },
    },
  });

  // eslint-disable-next-line no-console
  console.log({ alice, bob, trip });
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
