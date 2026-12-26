async function loadData(url, onChange = () => {}) {
  const result = {
    data: [],
    isLoading: true,
    error: null
  };

  onChange({ ...result });

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    result.data = await response.json();

  } catch (error) {
    result.error = error;

  } finally {
    result.isLoading = false;
    onChange({ ...result });
  }

  return result;
}

module.exports = { loadData };