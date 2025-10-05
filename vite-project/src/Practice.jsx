  import { useState } from 'react';

export default function MyForm() {
  const [inputs, setInputs] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    skill: 'Select',
    gender: '',
    check: false,
    message: ''
  });

  const [submitShow, setSubmitShow] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInputs(values => ({
      ...values,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputs);
    setSubmitShow(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto bg-gradient-to-br from-white via-gray-50 to-gray-100 shadow-2xl rounded-3xl p-12 mt-11 font-sans"
    >
      <h2 className="text-4xl font-extrabold text-center text-indigo-700 mb-10 tracking-wide drop-shadow-md">
        <i className="fas fa-user-edit mr-3 text-indigo-500"></i>
        Register Your Details
      </h2>

      {/* First Name */}
      <div className="mb-8">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="firstname">
          First Name
        </label>
        <div className="flex items-center border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-user text-indigo-400 mr-4 text-lg"></i>
          <input
            type="text"
            id="firstname"
            name="firstname"
            value={inputs.firstname}
            onChange={handleChange}
            placeholder="Enter your first name"
            required
            className="flex-grow outline-none text-indigo-900 placeholder-indigo-400 font-medium"
          />
        </div>
      </div>

      {/* Last Name */}
      <div className="mb-8">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="lastname">
          Last Name
        </label>
        <div className="flex items-center border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-user-tag text-indigo-400 mr-4 text-lg"></i>
          <input
            type="text"
            id="lastname"
            name="lastname"
            value={inputs.lastname}
            onChange={handleChange}
            placeholder="Enter your last name"
            required
            className="flex-grow outline-none text-indigo-900 placeholder-indigo-400 font-medium"
          />
        </div>
      </div>

      {/* Email */}
      <div className="mb-8">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="email">
          Email
        </label>
        <div className="flex items-center border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-envelope text-indigo-400 mr-4 text-lg"></i>
          <input
            type="email"
            id="email"
            name="email"
            value={inputs.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="flex-grow outline-none text-indigo-900 placeholder-indigo-400 font-medium"
          />
        </div>
      </div>

      {/* Password */}
      <div className="mb-8">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="password">
          Password
        </label>
        <div className="flex items-center border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-lock text-indigo-400 mr-4 text-lg"></i>
          <input
            type="password"
            id="password"
            name="password"
            value={inputs.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            className="flex-grow outline-none text-indigo-900 placeholder-indigo-400 font-medium"
          />
        </div>
      </div>

      {/* Skill (Dropdown) */}
      <div className="mb-8">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="skill">
          Skill
        </label>
        <div className="flex items-center border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-lightbulb text-yellow-400 mr-4 text-lg"></i>
          <select
            id="skill"
            name="skill"
            value={inputs.skill}
            onChange={handleChange}
            required
            className="flex-grow bg-transparent outline-none text-indigo-900 font-medium cursor-pointer"
          >
            <option value="Select" disabled>
              Select your skill
            </option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="JavaScript">JavaScript</option>
            <option value="React + Vite">React + Vite</option>
          </select>
        </div>
      </div>

      {/* Gender */}
      <div className="mb-10">
        <span className="block mb-4 text-gray-700 font-semibold tracking-wide">
          <i className="fas fa-venus-mars mr-2 text-indigo-500"></i> Gender
        </span>
        <div className="flex space-x-14 justify-center">
          <label className="inline-flex items-center cursor-pointer text-indigo-700 font-semibold">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={inputs.gender === 'male'}
              onChange={handleChange}
              className="form-radio text-indigo-600 h-6 w-6"
              required
            />
            <i className="fas fa-mars ml-3 text-indigo-600 text-xl"></i>
            <span className="ml-3">Male</span>
          </label>

          <label className="inline-flex items-center cursor-pointer text-pink-600 font-semibold">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={inputs.gender === 'female'}
              onChange={handleChange}
              className="form-radio text-pink-600 h-6 w-6"
              required
            />
            <i className="fas fa-venus ml-3 text-pink-600 text-xl"></i>
            <span className="ml-3">Female</span>
          </label>
        </div>
      </div>

      {/* Message */}
      <div className="mb-10">
        <label className="block mb-3 text-gray-700 font-semibold tracking-wide" htmlFor="message">
          Write here
        </label>
        <div className="flex items-start border border-indigo-300 rounded-xl px-4 py-3 bg-white shadow-md focus-within:ring-4 focus-within:ring-indigo-300 transition">
          <i className="fas fa-comment-dots text-indigo-400 mr-4 mt-2 text-lg"></i>
          <textarea
            id="message"
            name="message"
            value={inputs.message}
            onChange={handleChange}
            rows="4"
            placeholder="Write something..."
            className="flex-grow outline-none resize-none text-indigo-900 placeholder-indigo-400 font-medium"
          />
        </div>
      </div>

      {/* Checkbox */}
      <div className="mb-10 flex items-center justify-center">
        <input
          type="checkbox"
          id="check"
          name="check"
          checked={inputs.check}
          onChange={handleChange}
          className="form-checkbox text-indigo-600 h-6 w-6 rounded"
          required
        />
        <label htmlFor="check" className="ml-4 flex items-center cursor-pointer text-indigo-700 font-semibold text-lg select-none">
          <i className="fas fa-check-circle text-green-500 mr-3 text-xl"></i> I agree with terms
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-extrabold py-4 rounded-full shadow-xl transform hover:scale-105 transition duration-300"
      >
        <i className="fas fa-paper-plane mr-3"></i> Submit
      </button>

      {/* Current Values Table */}
      {submitShow && (
        <div className="mt-14 bg-indigo-50 border border-indigo-200 rounded-2xl p-6 shadow-inner text-indigo-900 font-medium tracking-wide">
          <h3 className="font-bold text-2xl mb-6 text-center drop-shadow-sm">
            <i className="fas fa-table mr-2 text-indigo-600"></i> Current Values
          </h3>

          <div className="overflow-x-auto bg-white rounded-xl shadow-md">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-indigo-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Field
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100 text-sm">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-user mr-2 text-indigo-500"></i>Name</td>
                  <td className="px-6 py-4">{inputs.firstname} {inputs.lastname}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-envelope mr-2 text-indigo-500"></i>Email</td>
                  <td className="px-6 py-4">{inputs.email}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-lock mr-2 text-indigo-500"></i>Password</td>
                  <td className="px-6 py-4"><code className="bg-gray-100 px-2 py-1 rounded">{'*'.repeat(inputs.password.length)}</code></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-lightbulb mr-2 text-yellow-400"></i>Skill</td>
                  <td className="px-6 py-4">{inputs.skill}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-venus-mars mr-2 text-indigo-500"></i>Gender</td>
                  <td className="px-6 py-4 capitalize">{inputs.gender}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4"><i className="fas fa-check mr-2 text-green-500"></i>Check</td>
                  <td className="px-6 py-4">{inputs.check ? 'Agreed' : 'Not agreed'}</td>
                </tr>
                <tr className="hover:bg-gray-50 align-top">
                  <td className="px-6 py-4"><i className="fas fa-comment mr-2 text-indigo-500"></i>Message</td>
                  <td className="px-6 py-4 whitespace-pre-wrap text-gray-700">{inputs.message}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </form>
  );
}
