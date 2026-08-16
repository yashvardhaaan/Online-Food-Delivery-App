import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';
import { addFood } from '../../services/foodService';

const AddFood = () => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: '',
        description: '',
        category: '',
        price: ''
    });

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

      const onSubmitHandler = async(event) => {
        event.preventDefault();
        if(!image) {
            toast.error('Please Select an Image');
            return;
        }

       try {
           await addFood(data, image);
           toast.success('Food Added Succesfully.');
           setData({name: '',description:'', category:'', price:''});
           setImage(null);
             
       } catch (error) {
        toast.error('Error Adding Food.'); 
        
       }
       
       }

    return (
        <div className="mx-2 mt-2">
            <div className="row ">

                <div className="card col-md-4">
                    <div className="card-body">
                        <h3 className="mb-4">Add Food</h3>
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="image" className="form-label">
                                    <img src={image ? URL.createObjectURL(image) : assets.upload} alt='' width={98} />
                                </label>
                                <input
                                    type="file"
                                    className="form-control"
                                    id="image"
                                    hidden
                                    onChange={(e) => setImage(e.target.files[0])} />

                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    placeholder="Chiken Biryani"
                                    required
                                    name='name'
                                    onChange={onChangeHandler} value={data.name}
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    id="description"
                                    rows="4"
                                    placeholder="Write Content here"
                                    required
                                    name='description'
                                    onChange={onChangeHandler} value={data.description}
                                ></textarea>
                            </div>

                            <select
                                name="category"
                                id="category"
                                className="form-control"
                                onChange={onChangeHandler}
                                value={data.category}
                            >
                                <option value="">Select Category</option>
                                <option value="Biryani">Biryani</option>
                                <option value="Burger">Burger</option>
                                <option value="Cake">Cake</option>
                                <option value="Pizza">Pizza</option>
                                <option value="Cold Drink">Cold Drink</option>
                                <option value="Rolls">Rolls</option>
                                <option value="South Indian">South Indian</option>
                                <option value="Paratha">Paratha</option>
                            </select>

                            <div className="mb-3">
                                <label htmlFor="price" className="form-label">Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    id="price"
                                    placeholder="&#8377;200"
                                    required
                                    name="price"
                                    onChange={onChangeHandler}
                                    value={data.price}
                                />
                            </div>
                            <div>
                                <button type="submit" className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default AddFood;