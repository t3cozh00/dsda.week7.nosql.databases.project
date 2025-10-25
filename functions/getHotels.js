const { fetch } = require("undici");

exports.handler = async function () {
  try {
    const query = `
      query {
        hotel_data {
          values { id name rating }
        }
      }`;

    const url = process.env.ENDPOINT;

    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-cassandra-token": process.env.ASTRA_TOKEN,
      },
      body: JSON.stringify({ query }),
    });

    const data = await resp.json();
    return { statusCode: 200, body: JSON.stringify(data) };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
};
