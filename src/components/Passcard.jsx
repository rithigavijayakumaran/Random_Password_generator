import React, { useCallback, useEffect, useState } from 'react';
import './Passcard.css';

function Passcard() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState('Weak');

  // Generate Password
  const generatePassword = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*()_+';

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // Determine Password Strength
  const checkStrength = useCallback(() => {
    let score = 0;
    if (length >= 12) score += 2;
    else if (length >= 8) score += 1;

    if (numberAllowed) score += 1;
    if (charAllowed) score += 1;

    if (score >= 4) setStrength('Strong');
    else if (score >= 2) setStrength('Medium');
    else setStrength('Weak');
  }, [length, numberAllowed, charAllowed]);

  // Run on change
  useEffect(() => {
    generatePassword();
    checkStrength();
    setCopied(false); // Reset copied label when password changes
  }, [length, numberAllowed, charAllowed, generatePassword, checkStrength]);

  // Copy to Clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="container">
        <h2 className="h2">Password Generator</h2>

        <div className="type">
          <input
            type="text"
            value={password}
            className="textbox"
            placeholder="Password"
            readOnly
          />
          <button className="btn" onClick={copyToClipboard}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <p className={`strength ${strength.toLowerCase()}`}>Strength: {strength}</p>

        <div className="elements">
          <div>
            <input
              type="range"
              min={6}
              max={20}
              className="slider"
              onChange={(e) => setLength(e.target.value)}
              value={length}
              name="length"
              id="length"
            />
            <label htmlFor="length" className="length">
              Length: {length}
            </label>
          </div>

          <div>
            <input
              type="checkbox"
              className="numcheckbox"
              name="number"
              id="number"
              checked={numberAllowed}
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="number" className="numcheckbox">
              Number
            </label>
          </div>

          <div>
            <input
              type="checkbox"
              className="charcheckbox"
              name="char"
              id="char"
              checked={charAllowed}
              onChange={() => {
                setcharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="char" className="charcheckbox">
              Character
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default Passcard;
