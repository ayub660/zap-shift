import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const Rider = () => {
     const { register,
             handleSubmit,
              control,
            //  formState: { errors } 
            } = useForm();

            const {user} = useAuth();
            
            const axiosSecure =  useAxiosSecure();

            const serviceCenters = useLoaderData();

    const regionsDuplicate = serviceCenters.map(c => c.region);

    const regions = [...new Set(regionsDuplicate)];
    //explore useMemo Use callback

  const districtByRegion = (region) => {
    const regionDistricts = serviceCenters.filter(c => c.region === region);
    const districts = regionDistricts.map(d => d.district);
    return districts;
};

    const riderRegion = useWatch({control, name :'Region'});
  const handleRiderApplication = data => {
    console.log(data);
    axiosSecure.post('/riders', data)
        .then(res => {
            if (res.data.insertedId) {
                 Swal.fire({
                   position: "top-end",
                  icon: "success",
                  title: "Your application has been submitted. we will reach to you in 45 days",
                  showConfirmButton: false,
                  timer: 2000
                });
                console.log('Rider application submitted successfully');
            }
        });
};
    return (
        <div>
<h2 className="text 4xl text-primary">Be a rider</h2>
          <form onSubmit={handleSubmit(handleRiderApplication)} className='mt-12 p-4 text-black'>
              
                {/* two column*/}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">

                    {/* Sender Details - 1st column */}
                    <div>
                        <fieldset className="fieldset  p-4 rounded-xl">
                            <h3 className="text-2xl font-semibold mb-4">Riders details</h3>
                            {/* Sender Name */}
                            <label className="label">Rider Name</label>
                            <input type="text" {...register('name')} 
                            defaultValue={user?.displayName}
                            className="input w-full" placeholder="Sender Name" />
                           
                           
                            {/* Sender Email */}

                            <label className="label">Email</label>
                            <input type="text" {...register('email')}
                            defaultValue={user?.email}
                            className="input w-full" placeholder="Sender Email" />

                            {/* Sender Rigion */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Rigions</legend>
                                <select {...register('Region')} defaultValue="Pick a browser" className="select">
                                    <option disabled={true}>Pick a Rigion</option>
                                    {
                                        regions.map((r, i) => <option key={i} value={r}>{r}</option>)
                                    }
                                </select>

                            </fieldset>
                            {/* Sender Districts*/}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend"> Districts</legend>
                                <select {...register('district')} defaultValue="Pick a District" className="select">
                                    <option disabled={true}>Pick a District</option>
                                    {
                                        districtByRegion(riderRegion).map((r, i) => <option key={i} value={r}>{r}</option>)
                                    }
                                </select>

                            </fieldset>



                            <label className="label mt-4">Your Address</label>
                            <input type="text" {...register('address')} className="input w-full" placeholder="Sender Address" />

                            <label className="label mt-4">Sender District</label>
                            
                        </fieldset>
                    </div>

                    {/* Receiver Details - 2nd column */}
                    <div>
                        <fieldset className="fieldset  p-4 rounded-xl">
                            <h3 className="text-2xl font-semibold mb-4">More details</h3>
                            <label className="label">Driving License</label>
                            {/* register-e receiverName  */}
                            <input type="text" {...register('license')} className="input w-full" placeholder="Driving License" />
                            {/* Receiver Email */}
                            <label className="label">NID</label>
                            <input type="text" {...register('nid')} className="input w-full" placeholder="NID" />


                              {/*Bike Information*/}
                             

                            <label className="label mt-4">Bike</label>
                            {/*  register-e receiverAddress  */}
                            <input type="text" {...register('Bike')} className="input w-full" placeholder="Bike" />
                            {/*Receiver District*/}
                             

                            

                            


                        </fieldset>
                    </div>

                </div>
                <input type="submit" className='btn btn-primary mt-7 text-black' value="Apply as a Rider" />
            </form>
        </div>
    );
};

export default Rider;