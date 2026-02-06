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
            available: true,
        },
        {
            name: 'Cheeseburger',
            description: 'Hambúrguer com queijo cheddar',
            price: 22.0,
            category: 'Lanche',
            available: true,
        },
        {
            name: 'X-Bacon',
            description: 'Hambúrguer com bacon crocante',
            price: 30.0,
            category: 'Lanche',
            available: true,
        },
        {
            name: 'Cachorro-Quente',
            description: 'Hot dog com molho e batata palha',
            price: 18.0,
            category: 'Lanche',
            available: true,
        },

        {
            name: 'Pizza Margherita',
            description: 'Molho de tomate, mussarela e manjericão',
            price: 45.0,
            category: 'Pizza',
            available: true,
        },
        {
            name: 'Pizza Calabresa',
            description: 'Calabresa fatiada e cebola',
            price: 48.0,
            category: 'Pizza',
            available: true,
        },
        {
            name: 'Pizza Quatro Queijos',
            description: 'Mussarela, parmesão, gorgonzola e catupiry',
            price: 52.0,
            category: 'Pizza',
            available: true,
        },
        {
            name: 'Pizza Portuguesa',
            description: 'Presunto, ovo, cebola e azeitona',
            price: 50.0,
            category: 'Pizza',
            available: true,
        },

        {
            name: 'Batata Frita',
            description: 'Porção de batatas crocantes',
            price: 15.0,
            category: 'Porção',
            available: true,
        },
        {
            name: 'Batata Frita com Cheddar',
            description: 'Batata frita com cheddar e bacon',
            price: 22.0,
            category: 'Porção',
            available: true,
        },
        {
            name: 'Anéis de Cebola',
            description: 'Porção de onion rings',
            price: 20.0,
            category: 'Porção',
            available: true,
        },

        {
            name: 'Lasanha à Bolonhesa',
            description: 'Lasanha de carne com molho vermelho',
            price: 35.0,
            category: 'Prato',
            available: true,
        },
        {
            name: 'Strogonoff de Frango',
            description: 'Frango com creme e champignon',
            price: 32.0,
            category: 'Prato',
            available: true,
        },
        {
            name: 'Prato Executivo',
            description: 'Arroz, feijão, bife e salada',
            price: 29.0,
            category: 'Prato',
            available: true,
        },

        {
            name: 'Refrigerante Lata',
            description: 'Refrigerante 350ml',
            price: 6.0,
            category: 'Bebida',
            available: true,
        },
        {
            name: 'Suco Natural',
            description: 'Suco natural de frutas',
            price: 8.0,
            category: 'Bebida',
            available: true,
        },
        {
            name: 'Água Mineral',
            description: 'Água sem gás 500ml',
            price: 4.0,
            category: 'Bebida',
            available: true,
        },

        {
            name: 'Pudim',
            description: 'Pudim de leite condensado',
            price: 12.0,
            category: 'Sobremesa',
            available: true,
        },
        {
            name: 'Mousse de Chocolate',
            description: 'Mousse cremoso de chocolate',
            price: 14.0,
            category: 'Sobremesa',
            available: true,
        },
        {
            name: 'Sorvete',
            description: 'Sorvete artesanal',
            price: 10.0,
            category: 'Sobremesa',
            available: true,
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
