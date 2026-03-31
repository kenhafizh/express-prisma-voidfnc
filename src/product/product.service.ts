// Service layer bertujuan handle business logic
// Kenapa dipisah? supaya tanggung jawabny ter-isolate dan functions nya
// Reusable

import { prisma } from "../db";
import findProducts from "./product.repository";

interface NewProductData {
  name: string;
  description: string;
  image: string;
  price: number;
}

const getAllProducts = async () => {
  const products = await findProducts();

  return products;
};

const getProductById = async (id: number) => {
  if (isNaN(id)) {
    throw Error("ID is not a valid number");
  }

  const product = await prisma.product.findUnique({
    where: {
      id,
    },
  });

  if (!product) {
    throw Error("Product not found");
  }

  return product;
};

const createProduct = async (newProductData: NewProductData) => {
  const product = await prisma.product.create({
    data: {
      name: newProductData.name,
      description: newProductData.description,
      image: newProductData.image,
      price: newProductData.price,
    },
  });

  return product;
};

const deleteProduct = async (productId: number) => {
  await getProductById(productId);

  await prisma.product.delete({
    where: {
      id: productId,
    },
    // DELETE FROM products WHERE id = {productId}
  });
};

const editProductById = async (
  productId: number,
  productData: NewProductData,
) => {
  await getProductById(productId);

  await prisma.product.update({
    where: {
      id: productId,
    },
    data: {
      description: productData.description,
      image: productData.image,
      name: productData.name,
      price: productData.price,
    },
  });
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  editProductById,
};
