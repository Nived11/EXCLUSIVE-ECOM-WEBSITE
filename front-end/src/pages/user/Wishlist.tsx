import BackButton from "../../components/common/BackButton";
import { Wishlistitems,Suggestionitems } from "../../features/user/wishlist";

const WishlistSection = () => {
  
  return (
    <div className="max-w-7xl mx-auto px-2 md:px-0 py-8 mb-12">
      <div>
        <BackButton/>
      </div>
      {/* Wishlist Section */}
      <Wishlistitems/>

      <Suggestionitems/>
     
      {/* Just For You Section */}
      
    </div>
  );
};

export default WishlistSection;