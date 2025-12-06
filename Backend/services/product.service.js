import Product from "../models/Product.js";

export const getProducts = async ({ search, category, page, limit }) => {
    const query = { isDeleted: false };

    if (search && search.trim().length > 0) {
        query["$or"] = [
            { name: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
        ];
    }

    if (category) {
        query.category = category;
    }

    const skip = (page - 1) * limit;

    const [total, data] = await Promise.all([
        Product.countDocuments(query),
        Product.find(query).skip(skip).limit(limit).lean()
    ]);

    return {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        data,
    };
};

export const editProduct = async (id, updateData) => {
    return await Product.findOneAndUpdate(
        { _id: id, isDeleted: false },
        updateData,
        { new: true }
    );
};


export const softDeleteProduct = async (id) => {
    return await Product.findOneAndUpdate(
        { _id: id },
        { isDeleted: true },
        { new: true }
    );
};

export const getProductById = async (id) => {
    return await Product.findById(id);
};

export const getCategories = async () => {
    const categories = await Product.distinct("category", { isDeleted: false });
    return categories;
};