function processData(data) {
  if (!data) return;
  return processData(data.value);
}

processData({ value: { value: { value: {} } } });