import React from 'react';
import {assets} from '../../assets/assets';

const AddFood = () => {
  return (
    <div className="container mt-2">
        <div className="row ">
           
                <div className="card col-md-4">
                    <div className="card-body">
                        <h3 className="mb-4">Add Food</h3>
                        <form>
                            <div className="mb-3">
                                <label htmlfor="image" className="form-label">
                                    <img src={assests.upload} alt='' width={98}/>
                                </label>
                                <input 
                                    type="file" 
                                    className="form-control" 
                                    id="image" 
                                    required 
                                    hidden
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlfor="name" className="form-label">Name</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    id="name" 
                                    placeholder="Enter your name" 
                                    required 
                                    name='name'
                                />
                            </div>
                            
                            <div className="mb-3">
                                <label htmlfor="description" className="form-label">Description</label>
                                <textarea 
                                    className="form-control" 
                                    id="description" 
                                    rows="4" 
                                    placeholder="Write your Description here"
                                    required
                                    name='description'
                                ></textarea>
                            </div>
                            
                            <div className="mb-3">
                                <label htmlfor="category" className="form-label"> Category </label>
                                <select name='category' id='category' className='form-control'>
                                    <option value="">Biryani</option>
                                    <option value="">Burger</option>
                                    <option value="">Cake</option>
                                    <option value="">Pizza</option>
                                    <option value="">Cold Drink</option>
                                    <option value="">Rolls</option>
                                    <option value="">South Indian</option>
                                    <option value="">Paratha</option>
                                </select>
                            </div>

                             <div className="mb-3">
                                <label htmlfor="price" className="form-label">Price</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    id="price" 
                                    placeholder="Price" 
                                    required 
                                    name='price'
                                />
                            </div>
                            <div className>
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