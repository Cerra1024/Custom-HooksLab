import { useEffect, useState } from 'react';
import useDebounce from '../hooks/useDebounce';

function DebounceSearchDemo() {
  const [search, setSearch] = useState('');
  const [delay, setDelay] = useState(500);

  const debouncedValue = useDebounce(search, delay);

  useEffect(() => {
    if (debouncedValue) {
      console.log(`Searching for: ${debouncedValue}`);
    }
  }, [debouncedValue]);

  return (
    <section>
      <h2>Debounce Search Demo</h2>

      <label htmlFor="delay">
        Debounce Delay (ms):
      </label>

      <input
        id="delay"
        type="number"
        value={delay}
        onChange={(event) =>
          setDelay(Number(event.target.value))
        }
      />

      <br />

      <label htmlFor="search">
        Search:
      </label>

      <input
        id="search"
        type="text"
        placeholder="Type to search..."
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
      />

      <p>
        <strong>Current Input:</strong> {search}
      </p>

      <p>
        <strong>Debounced Value:</strong> {debouncedValue}
      </p>

      <div>
        <h3>Simulated Search Results</h3>

        {debouncedValue ? (
          <p>Searching for "{debouncedValue}"...</p>
        ) : (
          <p>Type to see results.</p>
        )}
      </div>
    </section>
  );
}

export default DebounceSearchDemo;