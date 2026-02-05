export default function productValidation(req, res, next) {
    const { name, price, image, description, category } = req.body;

    if (!name && name !== String) {
        return res.status(400).json({ message: "Name is required" });
    }

    if (!price && price !== Number && price > 0) {
        return res.status(400).json({ message: "Price is required and must be a number greater than 0" });
    }

    if (!image && image !== String) {
        return res.status(400).json({ message: "Image is required" });
    }

    if (!description && description !== String && description.length > 10) {
        return res.status(400).json({ message: "Description is required and must be a string with at least 10 characters" });
    }

    if (!category && category !== String) {
        return res.status(400).json({ message: "Category is required" });
    }

    next();
}