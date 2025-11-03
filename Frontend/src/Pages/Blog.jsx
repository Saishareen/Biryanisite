import React from "react";

// Replace with your actual image paths
import BiryaniImage1 from "../assets/biryani1.jpg";
import BiryaniImage2 from "../assets/biryani2.jpg";
import BiryaniImage3 from "../assets/biryani3.jpg";

const Blog = () => {
  return (
    <section className="  bg-yellow-50 py-16 px-6 border-t border-yellow-200">
      <h2 className="text-4xl font-bold text-red-600 mb-10 text-center">
        The Story Behind Our Delicious Chicken Biryani
      </h2>

      {/* Section 1 */}
      <div className=" bg-yellow-50 flex flex-col md:flex-row items-center gap-6 mb-10 ">
        <div className="md:w-1/2 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_10px_24px_rgba(37,126,222,0.3)]">
          <img
            src={BiryaniImage1}
            alt="Chicken Biryani with spices"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 text-gray-700 text-2xl leading-relaxed">
          <p>
            Chicken Biryani is a fragrant and flavorful rice dish beloved across
            India and beyond. It combines tender marinated chicken with aromatic
            basmati rice, infused with a blend of spices such as saffron,
            cardamom, cloves, and cinnamon.
          </p>
        </div>
      </div>

      {/* Section 2 */}
      <div className="bg-yellow-50 flex flex-col md:flex-row-reverse items-center gap-6 mb-10">
        <div className="md:w-1/2 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_10px_24px_rgba(37,126,222,0.3)]">
          <img
            src={BiryaniImage2}
            alt="Serving Chicken Biryani"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 text-gray-700 text-2xl leading-relaxed">
          <p>
            Our recipe is rooted in traditional Hyderabadi biryani methods, slow
            cooked to perfection in a sealed pot called a “dum,” allowing all the
            flavors to meld beautifully. The rice grains remain fluffy, and the
            chicken is juicy and tender.
          </p>
        </div>
      </div>

      {/* Section 3 */}
      <div className="bg-yellow-50 flex flex-col md:flex-row items-center gap-6 mb-10">
        <div className="md:w-1/2 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-[0_10px_24px_rgba(37,126,222,0.3)]">
          <img
            src={BiryaniImage3}
            alt="Close up of Chicken Biryani"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 text-gray-700 text-2xl leading-relaxed">
          <p>
            We use only the freshest ingredients, including fragrant basmati rice,
            farm-fresh chicken, and hand-ground spices, to bring authentic taste
            to your plate.
          </p>
        </div>
      </div>

      <p className="text-gray-800 font-semibold text-center text-xl">
        Come taste the magic of our Chicken Biryani, where every bite is a
        celebration of flavor and tradition.
      </p>
    </section>
  );
};

export default Blog;
