import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import toast from 'react-hot-toast';
import { createUserApi } from '../api/api';

const Signupuser = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !age || !password || !address) {
      setError('All fields are required');
      toast.error("Please fill all fields");
      return;
    }
    setError('');
    try {
      const formData = new FormData();
      formData.append('username', name);
      formData.append('email', email);
      formData.append('age', age);
      formData.append('password', password);
      formData.append('address', address);

      const response = await createUserApi(formData);

      if (response.data.success) {
        toast.success(response.data.message);
        setTimeout(() => {
          window.location.href = '/loginuser';
        }, 1500);
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-purple-900 to-black px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="Utkrista Paudel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Paudel888@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              placeholder="25"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="1"
              max="120"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input
              type="text"
              placeholder="Kathmandu"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{' '}
          <Link to="/loginuser" className="text-purple-600 hover:underline">Login</Link>
        </p>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-900 transition"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signupuser;



// import React, { useState } from 'react';
// import { Link } from 'react-router'; 
// import toast from 'react-hot-toast';
// import { createUserApi } from '../api/api';

// const Signupuser = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name || !email || !password) {
//       setError('All fields are required');
//       toast.error("Please fill all fields");
//       return;
//     }
//     setError('');
//     try {
//       const formData = new FormData();
//       formData.append('username', name);
//       formData.append('email', email);
//       formData.append('password', password);

//       const response = await createUserApi(formData);

//       if (response.data.success) {
//         toast.success(response.data.message);
//         setTimeout(() => {
//           window.location.href = '/loginuser';
//         }, 1500);
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Something went wrong!");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-purple-900 to-black px-4">
//       <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
//         <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>
//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Full Name</label>
//             <input
//               type="text"
//               placeholder="Utkrista Paudel"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Email</label>
//             <input
//               type="email"
//               placeholder="Paudel888@gmail.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Password</label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//               required
//             />
//           </div>
//           {error && <p className="text-red-600 text-sm">{error}</p>}
//           <button
//             type="submit"
//             className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300"
//           >
//             Create Account
//           </button>
//         </form>

//         <p className="text-sm text-center text-gray-600 mt-4">
//           Already have an account?{' '}
//           <Link to="/loginuser" className="text-purple-600 hover:underline">Login</Link>
//         </p>

//         <div className="mt-6 text-center">
//           <Link
//             to="/"
//             className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-900 transition"
//           >
//             Go to Homepage
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signupuser;




// // import React from 'react';
// // import { Link } from 'react-router';

// // const Signupuser = () => {
// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-purple-900 to-black px-4">
// //       <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
// //         <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h2>
// //         <form className="space-y-5">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Full Name</label>
// //             <input
// //               type="text"
// //               placeholder="Utkrista Paudel"
// //               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               required
// //             />
// //           </div>
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Email</label>
// //             <input
// //               type="email"
// //               placeholder="Paudel888@gmail.com"
// //               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               required
// //             />
// //           </div>
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Password</label>
// //             <input
// //               type="password"
// //               placeholder="••••••••"
// //               className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
// //               required
// //             />
// //           </div>
// //           <button
// //             type="submit"
// //             className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300"
// //           >
// //             Create Account
// //           </button>
// //         </form>

// //         <p className="text-sm text-center text-gray-600 mt-4">
// //           Already have an account?{' '}
// //           <Link to="/loginuser" className="text-purple-600 hover:underline">Login</Link>
// //         </p>

// //         {/* Go to Homepage Button */}
// //         <div className="mt-6 text-center">
// //           <Link
// //             to="/"
// //             className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-900 transition"
// //           >
// //             Go to Homepage
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Signupuser;