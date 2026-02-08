import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

await prisma.food.createMany({
    data: [
        {
            name: 'Hambúrguer Artesanal',
            description: 'Pão brioche, carne 180g e queijo',
            price: 28.0,
            category: 'Lanche',
        },
        {
            name: 'Cheeseburger',
            description: 'Hambúrguer com queijo cheddar',
            price: 22.0,
            category: 'Lanche',
        },
        {
            name: 'Pizza Calabresa',
            description: 'Calabresa fatiada e cebola',
            price: 48.0,
            category: 'Pizza',
        },
        {
            name: 'Pizza Margherita',
            description: 'Molho de tomate, mussarela e manjericão',
            price: 45.0,
            category: 'Pizza',
        },
        {
            name: 'Batata Frita',
            description: 'Porção de batatas crocantes',
            price: 15.0,
            category: 'Porção',
        },
        {
            name: 'Anéis de Cebola',
            description: 'Porção de onion rings',
            price: 20.0,
            category: 'Porção',
        },
        {
            name: 'Lasanha à Bolonhesa',
            description: 'Lasanha de carne com molho vermelho',
            price: 35.0,
            category: 'Prato',
        },
        {
            name: 'Prato Executivo',
            description: 'Arroz, feijão, bife e salada',
            price: 29.0,
            category: 'Prato',
        },
        {
            name: 'Refrigerante Lata',
            description: 'Refrigerante 350ml',
            price: 6.0,
            category: 'Bebida',
        },
        {
            name: 'Pudim',
            description: 'Pudim de leite condensado',
            price: 12.0,
            category: 'Sobremesa',
        },
    ],
});

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
