import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../../Redux/propertySlice";


const Rent= () => {
  const dispatch = useDispatch();

  //  Get properties and status from Redux store
  const { properties, status, error } = useSelector((state) => state.properties);

  //  Fetch properties when component mounts
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProperties());
    }
  }, [status, dispatch]);

  return (
    <section className="container my-5">
      <h2 className="mb-4 text-center"> Properties For Rent</h2>

      {/*  Loading and Error states */}
      {status === "loading" && <p className="text-center">Loading properties...</p>}
      {status === "failed" && <p className="text-center text-danger">{error}</p>}

      <div className="row">
        {/*  Display properties */}
        {properties.slice(39, 50).map((property) => (
          <div className="col-md-4 mb-4" key={property.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
              <img
                  src={property.image}
                  className="card-img-top mb-3"/>
                <h5 className="card-title text-primary">Owner: {property.ownerName}</h5>
                <p className="card-text mb-1"><strong>Contact:</strong> {property.
contactNumber
}</p>
                <p className="card-text mb-1"><strong>City:</strong> {property.city}</p>
                <p className="card-text mb-1"><strong>State:</strong> {property.state}</p>
                <p className="card-text"><strong>Country:</strong> {property.country}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rent;
