// Berkomunikasi dengan Database
// Boleh pake ORM atau Raw Query

import { prisma } from "../db";

const findProducts = async () => {
  const products = await prisma.product.findMany();

  return products;
};

export default findProducts;
