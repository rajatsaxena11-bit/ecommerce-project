
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_MAINCATEGORY, CREATE_MAINCATEGORY_RED, DELETE_MAINCATEGORY, DELETE_MAINCATEGORY_RED, GET_MAINCATEGORY, GET_MAINCATEGORY_RED, UPDATE_MAINCATEGORY, UPDATE_MAINCATEGORY_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("maincategory",action.payload)
    yield put({ type: CREATE_MAINCATEGORY_RED, payload: response })

    //  let response = yield createMultipartRecord("maincategory",action.payload)    // For Backend
    // yield put({ type: CREATE_MAINCATEGORY_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("maincategory")
    yield put({ type: GET_MAINCATEGORY_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("maincategory",action.payload)
    yield put({ type: UPDATE_MAINCATEGORY_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("maincategory",action.payload)    // For Backend
    // yield put({ type: UPDATE_MAINCATEGORY_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("maincategory",action.payload)
    yield put({ type: DELETE_MAINCATEGORY_RED, payload: action.payload })
}


export default function* maincategorySagas() {
   yield takeEvery(CREATE_MAINCATEGORY, createSaga)   
    yield takeEvery(GET_MAINCATEGORY, getSaga)
    yield takeEvery(UPDATE_MAINCATEGORY, updateSaga)
    yield takeEvery(DELETE_MAINCATEGORY, deleteSaga)
}