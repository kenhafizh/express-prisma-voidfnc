// layer handle req dan res
// untuk handle validasi body, contoh apakah name string atau int datanya

import { PrismaPg } from "@prisma/adapter-pg";
import express from "express";
import { prisma } from "../db/index";
import {
  createProduct,
  deleteProduct,
  editProductById,
  getProductById,
} from "./product.service";

const router = express.Router();

// ini namanya controller

router.get("/:id", async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const product = await getProductById(productId);

    res.send(product);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    res.status(400).send(message);
  }
});

router.post("/", async (req, res) => {
  const newProductData = req.body;

  try {
    const product = await createProduct(newProductData);

    res.send({
      message: "Create Product Successfully",
      data: product,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    res.status(400).send(message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    await deleteProduct(parseInt(productId));

    res.send({
      message: "product delete successfully",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    res.status(400).send(message);
  }
});

router.put("/:id", async (req, res) => {
  const productId = req.params.id;
  const productData = req.body;

  if (
    !(
      productData.image &&
      productData.description &&
      productData.name &&
      productData.price
    )
  ) {
    return res.status(400).send("Some fields are missing");
  }

  const product = await editProductById(parseInt(productId), productData);

  res.send({
    message: "Edit Data Successfully",
    data: product,
  });
});

router.patch("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const productData = req.body;

    const product = await editProductById(parseInt(productId), productData);

    res.send({
      message: "Edit Data Successfully",
      data: product,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unknown error occurred";
    res.status(400).send(message);
  }
});

module.exports = router;
