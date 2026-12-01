// =====================================================
// PARTE COMUN (compartida por todos los proyectos)
// =====================================================
var rules_signup_common = {
    'signup-email': {
        required: true,
        emailExt: true,
        remote: {
            url: newURL + 'ajax/exist-email',
            type: 'post'
        }
    },
    'signup-password': {
        required: true,
        minlength: 5
    },
    'signup-password-repeat': {
        required: true,
        minlength: 5,
        equalTo: "#repeat-password"
    },
    'signup-fname': {
        minlength: 2,
        maxlength: 30,
        required: true
    },
    'signup-fsurname': {
        minlength: 2,
        maxlength: 50,
        required: true
    },
    'signup-conditions': {
        required: true
    }
};

var rules_register_step2_common = {
    'register-step2-email': {
        minlength: 3,
        required: true
    }
};

// =====================================================
// CL (practicatest.cl) — especifico
// =====================================================
var rules_signup = {
    ...rules_signup_common,
    'signup-provincia': {
        number: true,
        required: true
    },
    'signup-poblacion': {
        number: true,
        required: true
    }
};

var rules_custom_register_step2 = {
    ...rules_register_step2_common,
    'register-step2-poblacion': {
        required: true
    },
    'register-step2-provincia': {
        required: true
    }
};

// =====================================================
// AECOM (apruebaeunacom.cl) — especifico
// =====================================================
var rules_signup_eacom = {
    ...rules_signup_common,
    'signup-rut': {
        minlength: 5,
        maxlength: 15,
        required: false
    },
    'signup-is_medico': {
        required: true
    },
    'signup-pais_titulacion': {
        required: true
    },
    'signup-pais_reside': {
        required: true
    }
};

var rules_custom_register_aecom_step2 = {
    ...rules_register_step2_common,
    'register-step2-rut': {
        minlength: 5,
        maxlength: 15,
        required: false
    },
    'register-step2-is_medico': {
        required: true
    },
    'register-step2-pais_titulacion': {
        required: true
    },
    'register-step2-pais_reside': {
        required: true
    }
};

// =====================================================
// PREU (preutest.cl) — especifico
// =====================================================
var rules_signup_preu = {
    ...rules_signup_common,
    'signup-provincia': {
        number: true,
        required: true
    },
    'signup-poblacion': {
        number: true,
        required: true
    },
    'signup-curso_actual': {
        required: true
    }
};

var rules_custom_register_preu_step2 = {
    ...rules_register_step2_common,
    'register-step2-poblacion': {
        required: true
    },
    'register-step2-provincia': {
        required: true
    },
    'register-step2-curso_actual': {
        required: true
    }
};