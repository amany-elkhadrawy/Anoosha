const { cloudinary } = require("../config/cloudinary");
const Product = require("../features/products/products.model");

// runs after multer, in the product routes only.
// keeps req.file for the old single image code and builds the images array
// from the kept old images plus the new uploads.
const productImages = async (req, res, next) => {
  try {
    if (req.files && req.files.image && req.files.image.length) {
      req.file = req.files.image[0];
    }
    const newImages = (req.files && req.files.images ? req.files.images : []).map((file) => ({
      url: file.path,
      public_id: file.filename,
    }));
    let removed = [];
    if (req.body.removeImages) {
      try {
        removed = JSON.parse(req.body.removeImages);
      } catch (error) {
        removed = [];
      }
    }
    if (!newImages.length && !removed.length) {
      return next();
    }
    if (req.params.id) {
      const product = await Product.findById(req.params.id);
      const kept = (product && product.images ? product.images : []).filter(
        (image) => !removed.includes(image.public_id)
      );
      for (const public_id of removed) { try { await cloudinary.uploader.destroy(public_id); } catch (error) { console.log(error.message); } }
      req.body.images = [...kept, ...newImages];
    } else {
      req.body.images = newImages;
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = productImages;
