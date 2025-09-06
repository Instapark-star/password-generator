import { useState } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");

  function generatePassword() {
    let chars = "abcdefghijklmnopqrstuvwxyz";
    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pass);
  }

  function copyToClipboard() {
    if (password) {
      navigator.clipboard.writeText(password);
      alert("Password copied!");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="bg-white max-w-xl w-full rounded-2xl shadow-lg p-8 space-y-8">
        <h1 className="text-3xl font-extrabold text-center text-gray-900">
          Secure Password Generator
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-gray-700 mb-1">Length</label>
            <input
              type="number"
              min={4}
              max={32}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <span className="text-gray-700">Uppercase</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <span className="text-gray-700">Numbers</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <span className="text-gray-700">Symbols</span>
            </label>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={generatePassword}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Generate
          </button>
          <button
            onClick={copyToClipboard}
            disabled={!password}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold border ${
              password ? "text-blue-600 border-blue-600 hover:bg-blue-50" : "text-gray-400 border-gray-300 cursor-not-allowed"
            } transition`}
          >
            Copy
          </button>
        </div>

        {password && (
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-lg text-center select-all">
            {password}
          </div>
        )}
      </div>
    </div>
  );
}
