import React from 'react';
import { useForm } from 'react-hook-form';
import { useLoaderData, useRouteLoaderData } from 'react-router';

const sendParcel = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const serviceCenters = useLoaderData();

    const regionsDuplicate = serviceCenters.map(c => c.region);
    const regions = [...new Set(regionsDuplicate)];
    const senderRegion = watch('senderRegion');

    const districtByRegion = region => {
        const regionDristicts = serviceCenters.filter(c => c.region === region);
        const districts = regionDristicts.map(d => d.district);
        return districts;
    }

    console.log(regions)
    const handleSendParcel = data => {
        console.log(data);

    }

    //62.4 theke dekte hobe //

    return (
        <div>
            <h2 className='text-5xl font-bold'>Send a parcel</h2>
            <form onSubmit={handleSubmit(handleSendParcel)} className='mt-12 p-4 text-black'>
                {/* parcel type*/}
                <div>
                    <label className="label mr-4">
                        <input type="radio" {...register('parcelType')} value="document" className="radio" defaultChecked />
                        Document</label>
                    <label className="label">
                        <input type="radio" {...register('parcelType')} value="non-document" className="radio" />
                        Non-Document</label>
                </div>
                {/* parcel info name weight*/}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 my-8'>
                    <fieldset className="fieldset">
                        <label className="label">parcel Name</label>
                        <input type="text"{...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label">parcel Weight</label>
                        <input type="number"{...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight" />
                    </fieldset>
                </div>
                {/* two column*/}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">

                    {/* Sender Details - প্রথম কলাম */}
                    <div>
                        <fieldset className="fieldset  p-4 rounded-xl">
                            <h3 className="text-2xl font-semibold mb-4">Sender details</h3>
                            {/* Sender Name */}
                            <label className="label">Sender Name</label>
                            <input type="text" {...register('SenderName')} className="input w-full" placeholder="Sender Name" />
                            {/* Sender Email */}
                            <label className="label">Sender Email</label>
                            <input type="text" {...register('SenderEmail')} className="input w-full" placeholder="Sender Email" />

                            {/* Sender Rigion */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend"> Sender Rigions</legend>
                                <select {...register('senderRegion')} defaultValue="Pick a browser" className="select">
                                    <option disabled={true}>Pick a Rigion</option>
                                    {
                                        regions.map((r, i) => <option key={i} value={r}>{r}</option>)
                                    }
                                </select>

                            </fieldset>
                            {/* Sender Districts*/}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend"> Sender Districts</legend>
                                <select {...register('serderDistrict')} defaultValue="Pick a District" className="select">
                                    <option disabled={true}>Pick a District</option>
                                    {
                                        districtByRegion(senderRegion).map((r, i) => <option key={i} value={r}>{r}</option>)
                                    }
                                </select>

                            </fieldset>



                            <label className="label mt-4">Sender Address</label>
                            <input type="text" {...register('SenderAddress')} className="input w-full" placeholder="Sender Address" />

                            <label className="label mt-4">Sender District</label>
                            <input type="text" {...register('SenderDistrict')} className="input w-full" placeholder="Sender District" />
                        </fieldset>
                    </div>

                    {/* Receiver Details - দ্বিতীয় কলাম */}
                    <div>
                        <fieldset className="fieldset  p-4 rounded-xl">
                            <h3 className="text-2xl font-semibold mb-4">Receiver details</h3>
                            <label className="label">Receiver Name</label>
                            {/* register-e receiverName  */}
                            <input type="text" {...register('receiverName')} className="input w-full" placeholder="Receiver Name" />
                            {/* Receiver Email */}
                            <label className="label">Receiver Email</label>
                            <input type="text" {...register('ReceiverEmail')} className="input w-full" placeholder="Receiver Email" />

                            <label className="label mt-4">Receiver Address</label>
                            {/*  register-e receiverAddress  */}
                            <input type="text" {...register('receiverAddress')} className="input w-full" placeholder="Receiver Address" />


                        </fieldset>
                    </div>

                </div>
                <input type="submit" className='btn btn-primary text-black' value="Send  parcel" />
            </form>
        </div>
    );
};

export default sendParcel;