import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';
import { addToStoreCart, getStoreCart, removeFromCart } from '../../utilities/localStorage';
import Cart from '../cart/Cart';

const Bottles = ({bottlesPromise}) => {

    const [cart, setCart] = useState([]);

    const bottlesAgain = use(bottlesPromise);

     useEffect( () => {
         const storedCartIDs = getStoreCart();
        //  console.log(storedCartIDs);

         const storedCart  = [];

         for( const id of storedCartIDs )
         {
            const cartBottle = bottlesAgain.find( bottle => bottle.id === id  );

            if(cartBottle)
            {
                storedCart.push(cartBottle);
            }
         }

         setCart(storedCart);



     }, [bottlesAgain] )



    const handleAddToCart = (bottle) => {
        // console.log('handle clicked');
        const newCart = [...cart, bottle ];
        setCart(newCart);

       

        addToStoreCart(bottle.id);
    }

    const handleRemoveFromCart = id => {
        // console.log(id);
        const remainingCart = cart.filter( bottle => bottle.id !== id );
        setCart(remainingCart);
        removeFromCart(id);
    }

   



    const bottles = use(bottlesPromise);
    // console.log(bottles);
    return (
        <div>
            <h3>Bottles are: {bottles.length} </h3>
            <h4>Added to Cart: {cart.length} </h4>
            <Cart cart = {cart} handleRemoveFromCart = {handleRemoveFromCart} ></Cart>
           <div className='bottles-container' >
             {
                bottles.map( bottle => <Bottle 
                    key={bottle.id} 
                handleAddToCart = {handleAddToCart}

                    bottle = {bottle} >  </Bottle>)
            }
           </div>
        </div>
    );
};

export default Bottles;