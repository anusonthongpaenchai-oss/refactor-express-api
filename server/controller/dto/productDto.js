export const productInputDto = (body) => {
    const { name, price, image, description, category } = body;
    return { name, price, image, description, category };
};

export const productOutputDto = (product) => {
    const { name, price, image, description, category } = product;
    return { name, price, image, description, category };
};
