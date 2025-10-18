import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye, X, Plus, Minus } from 'lucide-react';

const ProductGrid = () => {
    const [hoveredProduct, setHoveredProduct] = useState(null);//mouse hansi productin ustunde oldugunu bilmek ucun
    const [selectedProduct, setSelectedProduct] = useState(null);//Bu, modalda göstərilən məhsulu saxlayır.Başlanğıcda null, çünki modal bağlıdır
    const [quantity, setQuantity] = useState(1);//seçilmiş məhsulun sayını saxlayır
    const products = [
        {
            id: 1,
            title: "Premium Arabica Beans",
            price: 24.99,
            img: "https://plus.unsplash.com/premium_photo-1673545518947-ddf3240090b1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29mZmVlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
            description: "Rich, smooth Arabica coffee beans from the highlands Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 2,
            title: "Dark Roast Espresso",
            price: 19.99,
            img: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
            description: "Bold and intense dark roast for espresso lovers Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 3,
            title: "Caramel Macchiato",
            price: 22.50,
            img: "https://images.unsplash.com/photo-1549652127-2e5e59e86a7a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
            description: "Sweet caramel blend with velvety texture Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 4,
            title: "Classic Latte Mix",
            price: 18.99,
            img: "https://images.unsplash.com/photo-1514066558159-fc8c737ef259?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
            description: "Smooth and creamy latte blend Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 5,
            title: "Morning Brew Special",
            price: 21.99,
            img: "https://images.unsplash.com/photo-1561478908-d067fe75a553?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
            description: "Perfect morning coffee blend Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 6,
            title: "Italian Espresso",
            price: 26.99,
            img: "https://images.unsplash.com/photo-1705952285570-113e76f63fb0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlJTIwZXNwcmVzc298ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
            description: "Authentic Italian espresso experience Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 7,
            title: "Turkish Coffee Delight",
            price: 23.50,
            img: "https://images.unsplash.com/photo-1711955684525-018e35b22b3b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGNvZmZlZSUyMHR1cmtpc2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
            description: "Traditional Turkish coffee blend Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        },
        {
            id: 8,
            title: "Americano Classic",
            price: 17.99,
            img: "https://images.unsplash.com/photo-1681026663170-a5647dcf6c5f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA2fHxjb2ZmZWUlMjBhbWVyaWNhbm98ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
            description: "Classic Americano coffee blend Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the"
        }
    ];

    const openModal = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    const closeModal = () => {
        setSelectedProduct(null);
        setQuantity(1);
    };

    const incrementQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    return (
        <div className="min-h-screen p-8 mt-[100px]">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-[#614D3A] mb-10 text-center" style={{ fontFamily: "Story Script" }}>Premium Coffee Collection</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            onMouseEnter={() => setHoveredProduct(product.id)}//hover state doldurur
                            onMouseLeave={() => setHoveredProduct(null)}//state bosalir
                        >
                            <div className="relative overflow-hidden bg-gray-50 h-[400px]">
                                <img
                                    src={product.img}
                                    alt={product.title}
                                    className={`w-full h-full object-cover transition-all duration-700 ${hoveredProduct === product.id ? 'scale-110 rotate-2' : 'scale-100'
                                        }`}
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                                    }`}>
                                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-3 transition-all duration-300 ${hoveredProduct === product.id ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                                        }`}>
                                        <button className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:bg-[#614D3A] hover:text-white transition-all duration-300 hover:scale-110">
                                            <ShoppingCart className="w-5 h-5" />
                                        </button>
                                        <button className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:bg-[#614D3A] hover:text-white transition-all duration-300 hover:scale-110">
                                            <Heart className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => openModal(product)}
                                            className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:bg-[#614D3A] hover:text-white transition-all duration-300 hover:scale-110"
                                        >
                                            <Eye className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.title}</h3>
                                <p className="text-[#614D3A] font-bold text-xl">${product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedProduct && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={closeModal}
                >
                    <div
                        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl transform transition-all"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative">
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all z-10"
                            >
                                <X className="w-6 h-6 text-gray-700" />
                            </button>

                            <div className="grid md:grid-cols-2">
                                <div className=" overflow-hidden">
                                    <img
                                        src={selectedProduct.img}
                                        alt={selectedProduct.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="p-8 flex flex-col justify-between">
                                    <div>
                                        <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedProduct.title}</h2>
                                        <p className="text-gray-600 mb-6 font-[cursive]">{selectedProduct.description}</p>
                                        <p className="text-4xl font-bold text-[#614D3A]">${selectedProduct.price}</p>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-6 bg-gray-100 rounded-xl p-2">
                                            <button
                                                onClick={decrementQuantity}
                                                className="bg-white rounded-lg p-3 hover:bg-[#614D3A] hover:text-white transition-all shadow-sm"
                                            >
                                                <Minus className="w-5 h-5" />
                                            </button>
                                            <span className="text-2xl font-bold text-gray-800 px-8">{quantity}</span>
                                            <button
                                                onClick={incrementQuantity}
                                                className="bg-white rounded-lg p-3 hover:bg-[#614D3A] hover:text-white transition-all shadow-sm"
                                            >
                                                <Plus className="w-5 h-5" />
                                            </button>
                                        </div>

                                        <button className="w-full bg-[#614D3A] text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
                                            Add to cart - ${(selectedProduct.price * quantity).toFixed(2)}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <section className="max-w-full mx-auto px-6 py-30 mt-[10px]">
                <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                        <div className="relative overflow-hidden h-[500px]">
                            <img
                                src="https://images.unsplash.com/photo-1695593217066-1e663f8524db?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFyYWJpYyUyMGNvZmZlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
                                alt="Arabic Coffee"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                <p className="text-sm uppercase tracking-wide mb-2 opacity-90 "style={{ fontFamily: "Story Script" }}>Products Essentials</p>
                                <h2 className="text-3xl font-bold mb-3"style={{ fontFamily: "Story Script" }}>Bottle With Wooden Cork</h2>
                                <p className="text-sm leading-relaxed mb-6 opacity-90 font-[cursive]">
                                    The Newtown sofa range is the first product Jonas Wagell has designed for Zaazuo,
                                    but one of the last to be finalized and launched.
                                </p>
                                <button className="bg-white text-gray-900 px-8 py-3 text-sm font-semibold rounded-lg hover:bg-[#614D3A] hover:text-white transition-all duration-300 transform hover:scale-105">
                                    BUY NOW / $196.98
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                        <div className="relative overflow-hidden h-[500px]">
                            <img
                                src="https://images.unsplash.com/photo-1595804903022-5e12d1150fdf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cm91c3RhJTIwY29mZmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500"
                                alt="Roasted Coffee"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                <p className="text-sm uppercase tracking-wide mb-2 opacity-90"style={{ fontFamily: "Story Script" }}>Products Furniture</p>
                                <h2 className="text-3xl font-bold mb-3"style={{ fontFamily: "Story Script" }}>Hauteville Plywood Chair</h2>
                                <p className="text-sm leading-relaxed mb-6 opacity-90 font-[cursive]">
                                    Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas.
                                </p>
                                <button className="bg-white text-gray-900 px-8 py-3 text-sm font-semibold rounded-lg hover:bg-[#614D3A] hover:text-white transition-all duration-300 transform hover:scale-105">
                                    BUY NOW / $396.90
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-14">
                    <img src="https://logos-world.net/wp-content/uploads/2020/09/Nescafe-Logo.png" alt="Coffee House" className="h-30 opacity-70 hover:opacity-100 transition" />
                    <img src="data:image/png;base64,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" alt="Brew Time" className="h-30 opacity-70 hover:opacity-100 transition" />
                    <img src="data:image/png;base64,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" alt="Roastery Co." className="h-22 opacity-70 hover:opacity-100 transition" />
                    <img src="data:image/png;base64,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" alt="Arabica Blend" className="h-16 opacity-70 hover:opacity-100 transition" />
                    <img src="data:image/png;base64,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" alt="Arabica Blend" className="h-40 opacity-70 hover:opacity-100 transition" />
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-semibold text-[#614D3A] mb-2 mt-[50px]" style={{ fontFamily: "Story Script" }}>Varieties of coffee</h2>
                    <p className="text-gray-500 text-xl" style={{ fontFamily: "Story Script" }}>
                        Mirum est notare quam littera gothica quam nunc putamus parum claram!
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                        <img src="https://keacoffee.com/cdn/shop/articles/how_to_brew_light_roasted_coffees.jpg?v=1740170003&width=1100" alt="Blog 1" className="h-[388px] w-full object-cover rounded-md" />
                        <h3 className="text-xl font-medium text-[#614D3A]"style={{ fontFamily: "Story Script" }}>Anteposuerit litterarum formas.</h3>
                        <p className="text-sm text-gray-500 font-[cursive]">
                            By <span className="text-gray-900 font-medium">Mr Admin</span> | November 16, 2017
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed font-[cursive]">
                            Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new
                            design-oriented brand introduced at the Ambiente show in February 2016.
                            Minimalist approach...
                        </p>
                        <button className="border border-[#614D3A] px-6 rounded-xl py-2 text-[16px] font-medium hover:bg-[#614D3A] hover:text-white transition">
                            Read More
                        </button>
                    </div>

                    <div className="space-y-4">
                        <img src="https://cdnimg.webstaurantstore.com/uploads/buying_guide/2020/8/2_bg_medium.jpg" alt="Blog 2" className="h-[388px] w-full object-cover rounded-md" />
                        <h3 className="text-xl font-medium text-[#614D3A]"style={{ fontFamily: "Story Script" }}>Anteposuerit litterarum formas.</h3>
                        <p className="text-sm text-gray-500 font-[cursive]">
                            By <span className="text-gray-900 font-medium font-[cursive]">Mr Admin</span> | November 06, 2017
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed font-[cursive]">
                            Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new
                            design-oriented brand introduced at the Ambiente show in February 2016.
                            Minimalist approach...
                        </p>
                        <button className="border border-[#614D3A] px-6 rounded-xl py-2 text-[16px] font-medium hover:bg-[#614D3A] hover:text-white transition">
                            Read More
                        </button>
                    </div>

                    <div className="space-y-4">
                        <img src="https://images.squarespace-cdn.com/content/v1/52d9fe91e4b0a0558dd679be/1616630480654-PO7IS7W0ZD2NGCO7WE9O/unsplash-image-TaFr0XnSFFs.jpg?format=1500w" alt="Blog 3" className="h-[388px] w-full object-cover rounded-md" />
                        <h3 className="text-lg font-medium text-[#614D3A]"style={{ fontFamily: "Story Script" }}>Anteposuerit litterarum formas.</h3>
                        <p className="text-sm text-gray-500">
                            By <span className="text-gray-900 font-medium font-[cursive]">Mr Admin</span> | November 06, 2017
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed font-[cursive]">
                            Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new
                            design-oriented brand introduced at the Ambiente show in February 2016.
                            Minimalist approach...
                        </p>
                        <button className="border border-[#614D3A] px-6 rounded-xl py-2 text-[16px] font-medium hover:bg-[#614D3A] hover:text-white transition">
                            Read More
                        </button>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 text-center mt-[20px]">
                <div className="max-w-xl mx-auto">
                    <h2 className="text-4xl font-semibold mb-4 text-[#614D3A] "style={{ fontFamily: "Story Script" }}>Get Discount Info</h2>
                    <p className="text-gray-500 mb-8">
                        Subscribe to the Outstock mailing list to receive updates on new arrivals,
                        special offers and other discount information.
                    </p>
                    <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <input
                            type="email"
                            placeholder="Enter your email..."
                            className="w-full border border-[#614D3A] rounded px-4 py-3 focus:outline-none focus:border-orange-900"
                        />
                        <button
                            type="submit"
                            className="border border-[#614D3A] rounded-xl px-6 py-3 text-[14px] font-medium hover:bg-[#614D3A] hover:text-white transition"
                        >
                            SUBSCRIBE
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};
export default ProductGrid;