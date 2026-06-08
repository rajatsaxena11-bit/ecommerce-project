// import React from 'react'

// export default function ImageValidator(e) {
//     let { files } = e.target
//     console.log(files)
//     if (files.length === 0)
//         return "Pic Field Is Mendatory"
//     else if (files.length === 1) {
//         let file = files[0]
//         if (file.size > 1048576)
//             return " File Is Too High Please Upload a File Upto 1MB"
//          else if (file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/png" || file.type === "image/webp" || file.type === "image/gif")
//             return ""
//         else
//             return "Invalid Pic Please Upload .jpeg, .jpg, .png, .webp, .gif"
//     }
//     else {
//          var errorMessage = []
//         Array.from(e.target.files).forEach((file, index) => {
//             if (file.size > 1048576)
//                 errorMessage.push(`Pic ${index + 1} Size Is Too High Please Upload a file upto 1MB`)
//             else if (file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/png" || file.type === "image/webp" || file.type === "image/gif");

            
//                 errorMessage.push(`Invalid Pic ${index + 1} Please Upload .jpeg, .jpg, .png, .webp, .gif Format`)
//         })
//         // console.log(errorMessage)
//         return errorMessage.length === 0 ? "" : errorMessage.toString()
//     }

// }

import React from 'react'

export default function ImageValidators(e) {
    let { files } = e.target
    // console.log(files)
    if (files.length === 0) {
        return "Pic Field Mendatory"
    } else if (files.length === 1) {
        let file = files[0]
        if (file.size > 1048576)
            return "Pic Size Is Too High Please Upload a file upto 1MB"
        else if (file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/png" || file.type === "image/webp" || file.type === "image/gif")
            return ""
        else
            return "Invalid Pic Please Upload .jpeg, .jpg, .png, .webp, .gif Format"
    }
    else {
        var errorMessage = []
        Array.from(e.target.files).forEach((file, index) => {
            if (file.size > 1048576)
                errorMessage.push(`Pic ${index + 1} Size Is Too High Please Upload a file upto 1MB`)
            else if (file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/png" || file.type === "image/webp" || file.type === "image/gif");

            else
                errorMessage.push(`Invalid Pic ${index + 1} Please Upload .jpeg, .jpg, .png, .webp, .gif Format`)
        })
        // console.log(errorMessage)
        return errorMessage.length === 0 ? "" : errorMessage.toString()
    }

}
