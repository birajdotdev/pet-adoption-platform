export default function EmailTemplate({}: {
  firstName: string | undefined;
  product: string;
}) {
  return `
  <!DOCTYPE html>
<html dir="ltr" lang="en">
  <head>
    <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
    <meta name="x-apple-disable-message-reformatting" />
  </head>
  <div
    style="
      display: none;
      overflow: hidden;
      line-height: 1px;
      opacity: 0;
      max-height: 0;
      max-width: 0;
    "
  >
    Join us to help pets find loving homes
  </div>

  <body
    style="
      background-color: #f3f3f5;
      font-family: HelveticaNeue, Helvetica, Arial, sans-serif;
    "
  >
    <table
      align="center"
      width="100%"
      border="0"
      cellpadding="0"
      cellspacing="0"
      role="presentation"
      style="
        max-width: 100%;
        width: 680px;
        margin: 0 auto;
        background-color: #ffffff;
      "
    >
      <tbody>
        <tr style="width: 100%">
          <td>
            <table
              align="center"
              width="100%"
              border="0"
              cellpadding="0"
              cellspacing="0"
              role="presentation"
              style="display: flex; background: #f3f3f5; padding: 20px 30px"
            >
              <tbody>
                <tr>
                  <td>
                    <table style="width: 100%; display: table">
                      <tr>
                        <td style="vertical-align: middle; padding-right: 10px">
                          <img
                            src="https://cloud.appwrite.io/v1/storage/buckets/66161997d96f33c11bbc/files/66540b740033a97fe2de/view?project=65edca8749f24007ffc2"
                            style="
                              display: block;
                              outline: none;
                              border: none;
                              text-decoration: none;
                            "
                            width="50"
                          />
                        </td>
                        <td style="vertical-align: middle">
                          <h1
                            style="
                              color: #2b2d6e;
                              font-size: 20px;
                              font-weight: bold;
                              margin: 0;
                            "
                          >
                            Happy Paws
                          </h1>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <table
              align="center"
              width="100%"
              border="0"
              cellpadding="0"
              cellspacing="0"
              role="presentation"
              style="
                border-radius: 5px 5px 0 0;
                display: flex;
                flex-direction: column;
                background-color: #2b2d6e;
              "
            >
              <tbody>
                <tr>
                  <td>
                    <table
                      align="center"
                      width="100%"
                      border="0"
                      cellpadding="0"
                      cellspacing="0"
                      role="presentation"
                    >
                      <tbody style="width: 100%">
                        <tr style="width: 100%">
                          <td
                            data-id="__react-email-column"
                            style="padding: 20px 30px 15px"
                          >
                            <h1
                              style="
                                color: #fff;
                                font-size: 27px;
                                font-weight: bold;
                                line-height: 27px;
                              "
                            >
                              Welcome to our Pet Adoption Platform!
                            </h1>
                            <p
                              style="
                                font-size: 17px;
                                line-height: 24px;
                                margin: 16px 0;
                                color: #fff;
                              "
                            >
                              Discover your new best friend today.
                            </p>
                          </td>
                          <td
                            data-id="__react-email-column"
                            style="padding: 30px 10px"
                          >
                            <img
                              src="https://cloud.appwrite.io/v1/storage/buckets/66161997d96f33c11bbc/files/66540b740033a97fe2de/view?project=65edca8749f24007ffc2"
                              style="
                                display: block;
                                outline: none;
                                border: none;
                                text-decoration: none;
                                max-width: 100%;"
                              width="340"
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <table
              align="center"
              width="100%"
              border="0"
              cellpadding="0"
              cellspacing="0"
              role="presentation"
              style="padding: 30px 30px 40px 30px"
            >
              <tbody>
                <tr>
                  <td>
                    <h2
                      style="
                        margin: 0 0 15px;
                        font-weight: bold;
                        font-size: 21px;
                        line-height: 21px;
                        color: #0c0d0e;
                      "
                    >
                      How to Find Your Perfect Pet
                    </h2>
                    <p
                      style="
                        font-size: 15px;
                        line-height: 21px;
                        margin: 16px 0;
                        color: #3c3f44;
                      "
                    >
                      Our platform is dedicated to helping pets find loving
                      homes. Here’s how you can start your journey:
                    </p>
                    <hr
                      style="
                        width: 100%;
                        border: none;
                        border-top: 1px solid #eaeaea;
                        margin: 30px 0;
                      "
                    />
                    <h2
                      style="
                        margin: 0 0 15px;
                        font-weight: bold;
                        font-size: 21px;
                        line-height: 21px;
                        color: #0c0d0e;
                      "
                    >
                      Search for Pets
                    </h2>
                    <p
                      style="
                        font-size: 15px;
                        line-height: 21px;
                        margin: 16px 0;
                        color: #3c3f44;
                      "
                    >
                      Use our search bar to find pets by breed, size, age, and
                      more. Here are some tips to help you get started:
                    </p>
                    <ul>
                      <li>
                        <p
                          style="
                            font-size: 15px;
                            line-height: 21px;
                            margin: 16px 0;
                            color: #3c3f44;
                          "
                        >
                          Looking for a specific breed? Enter it directly:
                          "Golden Retriever"
                        </p>
                      </li>
                      <li>
                        <p
                          style="
                            font-size: 15px;
                            line-height: 21px;
                            margin: 16px 0;
                            color: #3c3f44;
                          "
                        >
                          To search within specific categories, use filters to
                          narrow down your options.
                        </p>
                      </li>
                      <li>
                        <p
                          style="
                            font-size: 15px;
                            line-height: 21px;
                            margin: 16px 0;
                            color: #3c3f44;
                          "
                        >
                          Combine search terms to find your ideal pet: "small
                          dog" + "friendly"
                        </p>
                      </li>
                    </ul>
                    <p
                      style="
                        font-size: 15px;
                        line-height: 21px;
                        margin: 16px 0;
                        color: #3c3f44;
                      "
                    >
                      The more specific you are, the better your chances of
                      finding the perfect pet for you.
                    </p>
                    <hr
                      style="
                        width: 100%;
                        border: none;
                        border-top: 1px solid #eaeaea;
                        margin: 30px 0;
                      "
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>

  `;
}
