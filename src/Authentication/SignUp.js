import React, { useState } from "react";
import { validateEmail } from "../Utils";
import axios from "axios";
function SignUp() {
  var [Name, setName] = useState("");
  var [Email, setEmail] = useState("");
  var [Password, setPassword] = useState("");
  var [Mobile, setMobile] = useState("");
  //error variables for validation
  var [NameError, setNameError] = useState("");
  var [EmailError, setEmailError] = useState("");
  var [MobileError, setMobileError] = useState("");
  var [PasswordError, setPasswordError] = useState("");
  var [ApiErrorMessage, setApiErrorMessage] = useState("");
  var [ApiSuccessMessage, setApiSuccessMessage] = useState("");

  function handleNameChange(event) {
    Name = event.target.value;
    setName(Name);
  }
  function handleEmailChange(event) {
    Email = event.target.value;
    setEmail(Email);
  }
  function handlePasswordChange(event) {
    Password = event.target.value;
    setPassword(Password);
  }
  function handleMobileChange(event) {
    Mobile = event.target.value;
    setMobile(Mobile);
  }
  async function handleSubmit(event) {
    var noerrors = 0;
    if (Name === "" && Email === "" && Password === "" && Mobile === "") {
      alert("All fields are mandatory");
    }
    if (Name.length < 5) {
      setNameError("Name must be at least 5 characters long");
    } else {
      setNameError("");
      noerrors += 1;
    }
    if (validateEmail(Email) === false) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
      noerrors += 1;
    }
    if (Mobile.length < 10) {
      setMobileError("Mobile number must be at least 10 digits long");
    } else {
      setMobileError("");
      noerrors += 1;
    }
    if (Password.length < 8) {
      setPasswordError("Password must be at least 8 characters long");
    } else {
      setPasswordError("");
      noerrors += 1;
    }
    if (noerrors === 0) {
      var apiInputData = {
        Name: Name,
        Email: Email,
        Password: Password,
        Mobile: Mobile,
      };
      try {
        var apiResponse = await axios.post(
          "https://example.com/api/signup",
          apiInputData
        );
        if (apiResponse.data.result === "Success") {
          setApiSuccessMessage(apiResponse.data.message);
          setApiErrorMessage("");
        } else {
          setApiErrorMessage(apiResponse.data.message);
          setApiSuccessMessage("");
        }
      } catch (error) {
        setApiErrorMessage("error.message");
        setApiSuccessMessage("");
      }
    }
  }

  return (
    <div className="container">
      <div className="row justify-content-center"></div>
      <div className="col-md-6">
        <h2 className="mt-5">Sign Up for PeopleNexus</h2>
        <form>
          <div className="mb-3">
            <label htmlFor="Name" className="form-label">
              Name
            </label>
            <input
              type="text"
              onChange={(event) => handleNameChange(event)}
              className="form-control"
              id="Name"
              placeholder="Enter your name"
            />
            <div className="text-danger">{NameError}</div>
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              onChange={(event) => handleEmailChange(event)}
              className="form-control"
              id="email"
              placeholder="Enter your email"
            />
            <div className="text-danger">{EmailError}</div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              onChange={(event) => handlePasswordChange(event)}
              className="form-control"
              id="password"
              placeholder="Enter your password"
            />
            <div className="text-danger">{PasswordError}</div>
          </div>
          <div className="mb-3">
            <label htmlFor="Mobile" className="form-label">
              Mobile Number
            </label>
            <input
              type="text"
              onChange={(event) => handleMobileChange(event)}
              className="form-control"
              id="Mobile"
              placeholder="Enter your mobile number"
            />
            <div className="text-danger">{MobileError}</div>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            onClick={(event) => handleSubmit()}
          >
            Sign Up
          </button>
        </form>
        <div className="text-danger">{ApiErrorMessage}</div>
        <div className="text-success">{ApiSuccessMessage}</div>
        <br />
        <div>
          {Name}
          <br />
          {Email}
          <br />
          {Password}
          <br />
          {Mobile}
          <br />
        </div>
      </div>
    </div>
  );
}

export default SignUp;
