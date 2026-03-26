import React from 'react'
import Img1 from "../../assets/shirt/shirt.png"
import Img2 from "../../assets/shirt/shirt2.png"
import Img3 from "../../assets/shirt/shirt3.png"
import { FaStar } from 'react-icons/fa'

const ProductsData = [
    {
        id: 1,
        img: Img1,
        title: "Casual Wear",
        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit vitae, sed adipisci velit sequi reprehenderit exercitationem ipsa quae illum fugiat repellendus reiciendis pariatur eaque voluptatibus magni nulla? Nihil, molestiae consequuntur.",
    },
    {
        id: 2,
        img: Img2,
        title: "Printed Shirt",
        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit vitae, sed adipisci velit sequi reprehenderit exercitationem ipsa quae illum fugiat repellendus reiciendis pariatur eaque voluptatibus magni nulla? Nihil, molestiae consequuntur.",
    },
    {
        id: 3,
        img: Img3,
        title: "Women Shirt",
        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit vitae, sed adipisci velit sequi reprehenderit exercitationem ipsa quae illum fugiat repellendus reiciendis pariatur eaque voluptatibus magni nulla? Nihil, molestiae consequuntur.",
    },
]

const TopProducts = ({ handleOrderPopup }) => {
    return (
        <div className='container mx-auto'>  {/* ✅ added mx-auto */}
            <div className='text-center mb-24'>  {/* ✅ text-left → text-center, mg-24 → mb-24 */}
                <p className='text-sm text-primary' data-aos="fade-up">  {/* ✅ fixed typo: dta-aos → data-aos */}
                    Top Rated products for you
                </p>
                <h1 className='text-3xl font-bold' data-aos="fade-up">
                    Best Products
                </h1>
                <p className='text-xs text-gray-400' data-aos="fade-up">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Omnis amet voluptatem aliquid laborum ipsam maiores eum tenetur totam modi atque praesentium neque rerum iusto quasi reprehenderit quibusdam, et in commodi?
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
                {ProductsData.map((data) => (
                    <div
                        key={data.id}  // ✅ added key prop
                        data-aos="zoom-in"
                        className='rounded-2xl text-center bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px] w-full pt-20 pb-6 px-4'  // ✅ added pt-20 pb-6 px-4 for spacing
                    >
                        <div>
                            <img
                                src={data.img}
                                alt="top product images"
                                className='max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md'
                            />
                        </div>
                        <div className='w-full flex items-center justify-center gap-1 -mt-12'>  {/* ✅ added -mt-12 to pull stars up */}
                            <FaStar className='text-yellow-500' />
                            <FaStar className='text-yellow-500' />
                            <FaStar className='text-yellow-500' />
                            <FaStar className='text-yellow-500' />
                        </div>
                        <h1 className='text-xl font-bold mt-2'>{data.title}</h1>
                        <p className='text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2 mt-2'>
                            {data.desc}
                        </p>
                        <button
                            onClick={handleOrderPopup}
                            className='bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary'>
                            Order Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TopProducts