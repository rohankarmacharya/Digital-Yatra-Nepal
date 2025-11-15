import React, { useState, ChangeEvent } from 'react';

function Apply() {
  const [citizenshipFront, setCitizenshipFront] = useState<File | null>(null);
  const [citizenshipBack, setCitizenshipBack] = useState<File | null>(null);
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);

  const [citizenshipFrontPreview, setCitizenshipFrontPreview] = useState('');
  const [citizenshipBackPreview, setCitizenshipBackPreview] = useState('');
  const [passportPhotoPreview, setPassportPhotoPreview] = useState('');

  const handleCitizenshipFrontChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setCitizenshipFront(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCitizenshipFrontPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setCitizenshipFrontPreview('');
    }
  };

  const handleCitizenshipBackChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setCitizenshipBack(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCitizenshipBackPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setCitizenshipBackPreview('');
    }
  };

  const handlePassportPhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setPassportPhoto(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPassportPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPassportPhotoPreview('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-lg p-8 space-y-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Passport Application Form
        </h1>

        {/* Demographic Information Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
            Demographic Information
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Last Name/Surname */}
            <div>
              <label htmlFor="lastName" className="block text-gray-700 text-sm font-bold mb-2">
                Last Name / Surname <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="lastName"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter your last name"
                required
              />
            </div>

            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-gray-700 text-sm font-bold mb-2">
                First Name <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="firstName"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter your first name"
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Gender <span className="text-red-500">*</span>:
              </label>
              <div className="flex items-center space-x-4">
                <label>
                  <input type="radio" name="gender" value="male" className="mr-1" required />
                  Male
                </label>
                <label>
                  <input type="radio" name="gender" value="female" className="mr-1" required />
                  Female
                </label>
                <label>
                  <input type="radio" name="gender" value="other" className="mr-1" required />
                  Other
                </label>
              </div>
            </div>

            {/* Date of Birth (AD) */}
            <div>
              <label htmlFor="dateOfBirthAD" className="block text-gray-700 text-sm font-bold mb-2">
                Date of Birth (A.D.) - YYYY-MM-DD <span className="text-red-500">*</span>:
              </label>
              <input
                type="date"
                id="dateOfBirthAD"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>

            {/* Is this exact Date of Birth? */}
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">
                Is this exact Date of Birth? <span className="text-red-500">*</span>:
              </label>
              <div className="flex items-center space-x-4">
                <label>
                  <input type="radio" name="exactDate" value="yes" className="mr-1" required />
                  Yes
                </label>
                <label>
                  <input type="radio" name="exactDate" value="no" className="mr-1" required />
                  No
                </label>
              </div>
            </div>

            {/* Date of Birth (B.S.) */}
            <div>
              <label htmlFor="dateOfBirthBS" className="block text-gray-700 text-sm font-bold mb-2">
                Date of Birth B.S. (Nepali) - YYYY-MM-DD <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="dateOfBirthBS"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="YYYY-MM-DD"
                required
              />
            </div>

            {/* Place of Birth */}
            <div>
              <label htmlFor="placeOfBirth" className="block text-gray-700 text-sm font-bold mb-2">
                Place of Birth (District/Country if born abroad) <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="placeOfBirth"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Place of birth"
                required
              />
            </div>

            {/* Birth Country */}
            <div>
              <label htmlFor="birthCountry" className="block text-gray-700 text-sm font-bold mb-2">
                Birth Country <span className="text-red-500">*</span>:
              </label>
              <select
                id="birthCountry"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              >
                <option value="">Select Country</option>
                <option value="nepal">Nepal</option>
                <option value="india">India</option>
                {/* Add more countries as needed */}
              </select>
            </div>

            {/* Nationality */}
            <div>
              <label htmlFor="nationality" className="block text-gray-700 text-sm font-bold mb-2">
                Nationality <span className="text-red-500">*</span>:
              </label>
              <select
                id="nationality"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              >
                <option value="">Select Nationality</option>
                <option value="nepali">Nepali</option>
                <option value="Indian">Indian</option>
                {/* Add more countries as needed */}
              </select>
            </div>

            {/* Father Name */}
            <div>
              <label htmlFor="fatherName" className="block text-gray-700 text-sm font-bold mb-2">
                Father's Full Name <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="fatherName"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Father's Full Name"
                required
              />
            </div>

            {/* Mother Name */}
            <div>
              <label htmlFor="motherName" className="block text-gray-700 text-sm font-bold mb-2">
                Mother's Full Name <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="motherName"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Mother's Full Name"
                required
              />
            </div>

            {/* Citizenship Number */}
            <div>
              <label htmlFor="citizenshipNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Number <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="citizenshipNumber"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Citizenship Number"
                required
              />
            </div>
          </form>
        </section>

        {/* Citizenship Information Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
            Citizenship Information
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* National Identity Number (NIN) */}
            <div>
              <label htmlFor="nin" className="block text-gray-700 text-sm font-bold mb-2">
                National Identity Number (NIN - Enter Only Digits):
              </label>
              <input
                type="text"
                id="nin"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Only Digits"
              />
            </div>

            {/* Citizenship Number or Permit Number */}
            <div>
              <label htmlFor="citizenshipNumberOrPermitNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Number or Permit Number <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="citizenshipNumberOrPermitNumber"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Number"
                required
              />
            </div>

            {/* Citizenship Date of Issue B.S. */}
            <div>
              <label htmlFor="citizenshipDateOfIssueBS" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Date of Issue B.S. (Nepali date) <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="citizenshipDateOfIssueBS"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="YYYY-MM-DD"
                required
              />
            </div>

            {/* Citizenship Place of Issue (District) */}
            <div>
              <label htmlFor="citizenshipPlaceOfIssue" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Place of Issue (District) <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="citizenshipPlaceOfIssue"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter Citizenship Place of Issue"
                required
              />
            </div>

            {/* Citizenship Place of Issue (Abroad) */}
            <div>
              <label htmlFor="citizenshipPlaceOfIssueAbroad" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Place of Issue (Abroad) <span className="text-red-500">*</span>:
              </label>
              <select
                id="citizenshipPlaceOfIssueAbroad"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              >
                <option value="">Select Place</option>
                <option value="nepal">Nepal</option>
                <option value="india">India</option>
                {/* Add more countries as needed */}
              </select>
            </div>
          </form>
        </section>

        {/* Applicant Contact Information Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
            Applicant's Contact Details
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mobile Number */}
            <div>
              <label htmlFor="mobileNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Mobile Number <span className="text-red-500">*</span>:
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  +977
                </span>
                <input
                  type="tel"
                  id="mobileNumber"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline pl-12"
                  placeholder="Enter your mobile number"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email:
              </label>
              <input
                type="email"
                id="email"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter your email"
              />
            </div>

            {/* Main Address House Number */}
            <div>
              <label htmlFor="mainAddressHouseNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Main Address House Number:
              </label>
              <input
                type="text"
                id="mainAddressHouseNumber"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter house number"
              />
            </div>

            {/* Main Address Street/Village */}
            <div>
              <label htmlFor="mainAddressStreet" className="block text-gray-700 text-sm font-bold mb-2">
                Main Address Street/Village <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="mainAddressStreet"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter street or village"
                required
              />
            </div>

            {/* Main Address Ward */}
            <div>
              <label htmlFor="mainAddressWard" className="block text-gray-700 text-sm font-bold mb-2">
                Main Address Ward <span className="text-red-500">*</span>:
              </label>
              <input
                type="text"
                id="mainAddressWard"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter ward number"
                required
              />
            </div>

            {/* Main Address Country */}
            <div>
              <label htmlFor="mainAddressCountry" className="block text-gray-700 text-sm font-bold mb-2">
                Main Address Country:
              </label>
              <select
                id="mainAddressCountry"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              >
                <option value="nepal">Nepal</option>
                <option value="india">India</option>
                <option value="malaysia">Malaysia</option>
                <option value="Bhutan">Bhutan</option>
                <option value="Bangladesh">Bangladesh</option>
                <option value="U.A.E">U.A.E</option>
                <option value="America">America</option>
                <option value="France">France</option>
                <option value="Australia">Australia</option>
                {/* Add more countries as needed */}
              </select>
            </div>
          </form>
        </section>

        {/* File Upload Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
            Mandatory Files
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Citizenship Certificate Front */}
            <div>
              <label htmlFor="citizenshipFront" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Certificate Front:
              </label>
              <div className="relative border-2 border-dashed rounded-md p-4 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition">
                <input
                  type="file"
                  id="citizenshipFront"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleCitizenshipFrontChange}
                  required
                />
                <div className="text-center">
                  {citizenshipFrontPreview ? (
                    <img
                      src={citizenshipFrontPreview}
                      alt="Citizenship Front Preview"
                      className="max-h-24 mx-auto rounded-md"
                    />
                  ) : (
                    <>
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L40 8m0 0H28m4 24H12"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="mt-1 text-sm text-gray-600">
                        {citizenshipFront ? citizenshipFront.name : 'Upload a file'}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Citizenship Certificate Back */}
            <div>
              <label htmlFor="citizenshipBack" className="block text-gray-700 text-sm font-bold mb-2">
                Citizenship Certificate Back:
              </label>
              <div className="relative border-2 border-dashed rounded-md p-4 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition">
                <input
                  type="file"
                  id="citizenshipBack"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleCitizenshipBackChange}
                  required
                />
                <div className="text-center">
                  {citizenshipBackPreview ? (
                    <img
                      src={citizenshipBackPreview}
                      alt="Citizenship Back Preview"
                      className="max-h-24 mx-auto rounded-md"
                    />
                  ) : (
                    <>
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L40 8m0 0H28m4 24H12"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="mt-1 text-sm text-gray-600">
                        {citizenshipBack ? citizenshipBack.name : 'Upload a file'}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Passport Photo */}
            <div>
              <label htmlFor="passportPhoto" className="block text-gray-700 text-sm font-bold mb-2">
                Passport Photo:
              </label>
              <div className="relative border-2 border-dashed rounded-md p-4 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition">
                <input
                  type="file"
                  id="passportPhoto"
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handlePassportPhotoChange}
                  required
                />
                <div className="text-center">
                  {passportPhotoPreview ? (
                    <img
                      src={passportPhotoPreview}
                      alt="Passport Photo Preview"
                      className="max-h-24 mx-auto rounded-md"
                    />
                  ) : (
                    <>
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L40 8m0 0H28m4 24H12"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="mt-1 text-sm text-gray-600">
                        {passportPhoto ? passportPhoto.name : 'Upload a file'}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <div className="text-center">
          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-md focus:outline-none focus:shadow-outline transition"
            type="submit"
          >
            Submit Application
          </button>
        </div>
      </div>
    </div>
  );
}

export default Apply;
