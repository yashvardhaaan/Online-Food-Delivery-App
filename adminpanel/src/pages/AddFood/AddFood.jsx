import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import { addFood } from '../../services/foodService';

const AddFood = () => {

    const [image, setImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [data, setData] = useState({
        name: '',
        description: '',
        category: '',
        price: ''
    });

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;

        setData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const onSubmitHandler = async (event) => {
        event.preventDefault();

        // Prevent duplicate submission
        if (isSubmitting) {
            return;
        }

        if (!image) {
            toast.error('Please Select an Image');
            return;
        }

        setIsSubmitting(true);

        try {

            await addFood(data, image);

            toast.success('Food Added Successfully.');

            setData({
                name: '',
                description: '',
                category: '',
                price: ''
            });

            setImage(null);

        } catch (error) {

            console.error('Error adding food:', error);

            toast.error(
                error?.response?.data?.message ||
                'Error Adding Food.'
            );

        } finally {

            // Always unlock the form
            setIsSubmitting(false);

        }
    };

    return (
        <div className="mx-2 mt-2">

            <div className="row">

                <div className="card col-md-4">

                    <div className="card-body">

                        <h3 className="mb-4">
                            Add Food
                        </h3>

                        <form onSubmit={onSubmitHandler}>

                            {/* IMAGE */}

                            <div className="mb-3">

                                <label
                                    htmlFor="image"
                                    className="form-label"
                                >
                                    <img
                                        src={
                                            image
                                                ? URL.createObjectURL(image)
                                                : assets.upload
                                        }
                                        alt="Food"
                                        width={98}
                                    />
                                </label>

                                <input
                                    type="file"
                                    className="form-control"
                                    id="image"
                                    hidden
                                    accept="image/*"
                                    disabled={isSubmitting}
                                    onChange={(e) =>
                                        setImage(e.target.files[0])
                                    }
                                />

                            </div>


                            {/* NAME */}

                            <div className="mb-3">

                                <label
                                    htmlFor="name"
                                    className="form-label"
                                >
                                    Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    placeholder="Chicken Biryani"
                                    required
                                    name="name"
                                    disabled={isSubmitting}
                                    onChange={onChangeHandler}
                                    value={data.name}
                                />

                            </div>


                            {/* DESCRIPTION */}

                            <div className="mb-3">

                                <label
                                    htmlFor="description"
                                    className="form-label"
                                >
                                    Description
                                </label>

                                <textarea
                                    className="form-control"
                                    id="description"
                                    rows="4"
                                    placeholder="Write Content here"
                                    required
                                    name="description"
                                    disabled={isSubmitting}
                                    onChange={onChangeHandler}
                                    value={data.description}
                                />

                            </div>


                            {/* CATEGORY */}

                            <select
                                name="category"
                                id="category"
                                className="form-control mb-3"
                                disabled={isSubmitting}
                                onChange={onChangeHandler}
                                value={data.category}
                                required
                            >

                                <option value="">
                                    Select Category
                                </option>

                                <option value="Biryani">
                                    Biryani
                                </option>

                                <option value="Burger">
                                    Burger
                                </option>

                                <option value="Cake">
                                    Cake
                                </option>

                                <option value="Ice Cream">
                                    Ice Cream
                                </option>

                                <option value="Pizza">
                                    Pizza
                                </option>

                                <option value="Rolls">
                                    Rolls
                                </option>

                                <option value="Salad">
                                    Salad
                                </option>

                            </select>


                            {/* PRICE */}

                            <div className="mb-3">

                                <label
                                    htmlFor="price"
                                    className="form-label"
                                >
                                    Price
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    id="price"
                                    placeholder="₹200"
                                    required
                                    name="price"
                                    min="1"
                                    disabled={isSubmitting}
                                    onChange={onChangeHandler}
                                    value={data.price}
                                />

                            </div>


                            {/* SUBMIT */}

                            <div>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isSubmitting}
                                >

                                    {isSubmitting ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                                role="status"
                                                aria-hidden="true"
                                            />

                                            Adding...
                                        </>
                                    ) : (
                                        'Add Food'
                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AddFood;