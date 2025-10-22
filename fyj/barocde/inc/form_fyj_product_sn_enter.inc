config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    var fyj_product_code = myForm.findField('fyj_product_sn_enter__fyj_product_code'); //多单位控件
    var fyj_batch_code = myForm.findField('fyj_product_sn_enter__fyj_batch_code');
    var fyj_product_date = myForm.findField('fyj_product_sn_enter__fyj_product_date');
    var becreate = function () {
        var fyj_use_batch_value = myForm.findField('fyj_product_sn_enter__fyj_use_batch').getValue();
        var fyj_use_shelf_value = myForm.findField('fyj_product_sn_enter__fyj_use_shelf').getValue();
        var fyj_auditing_value = myForm.findField('fyj_product_sn_enter__fyj_auditing').getValue();
        var fyj_batch_select_value = myForm.findField('fyj_product_sn_enter__fyj_batch_select').getValue();
        var fyj_batch_code = myForm.findField('fyj_product_sn_enter__fyj_batch_code');
        var fyj_product_date = myForm.findField('fyj_product_sn_enter__fyj_product_date');
        var fyj_invalid_date = myForm.findField('fyj_product_sn_enter__fyj_invalid_date');
        if (fyj_auditing_value == '0') {
            if (fyj_use_batch_value == '1') {
                fyj_batch_code.setReadOnly(false);
                if (fyj_use_shelf_value == '1') {
                    if (fyj_batch_select_value == '1') {
                        fyj_product_date.setReadOnly(true);
                        fyj_invalid_date.setReadOnly(true);
                    } else {

                        fyj_product_date.setReadOnly(false);
                        fyj_invalid_date.setReadOnly(false);
                    }
                } else {
                    fyj_product_date.setReadOnly(true);
                    fyj_invalid_date.setReadOnly(true);
                }
            } else {
                fyj_batch_code.setReadOnly(true);
                fyj_product_date.setReadOnly(true);
                fyj_invalid_date.setReadOnly(true);
            }
        }
    }

    //设置字段可编辑状态
    event.initOther = function () {
        becreate();
    };

    event.on('beforecreate', function (formNode) {
        becreate();
    });

    event.on('afteraudit', function (formNode) {
        becreate();
    });

    fyj_product_date.on('change', function (field) {
        var fyj_product_date_value = myForm.findField('fyj_product_sn_enter__fyj_product_date').getValue();
        var fyj_shelf_life = myForm.findField('fyj_product_sn_enter__fyj_shelf_life').getValue();
        var fyj_shelf_unit = myForm.findField('fyj_product_sn_enter__fyj_shelf_unit').getValue();
		var date = new Date(fyj_product_date_value.toDateString());
		var a = date.setDate(date.getDate());
        if(fyj_shelf_unit == '1'){
			var date_year = date.setFullYear(parseInt(date.getFullYear()) + parseInt(fyj_shelf_life));
			var date_new = new Date(date_year);
			myForm.findField('fyj_product_sn_enter__fyj_invalid_date').setValue(date_new);
		}
		if(fyj_shelf_unit == '2'){
			var date_month = date.setMonth((parseInt(date.getMonth()) + parseInt(fyj_shelf_life)));
			var date_new = new Date(date_month);
			myForm.findField('fyj_product_sn_enter__fyj_invalid_date').setValue(date_new);
		}
		if(fyj_shelf_unit == '3'){
			var date_day = date.setDate(parseInt(date.getDate()) + parseInt(fyj_shelf_life));
			var date_new = new Date(date_day);
			myForm.findField('fyj_product_sn_enter__fyj_invalid_date').setValue(date_new);
		}
    });

    fyj_product_code.on('change', function (field) {
        var fyj_use_batch_value = myForm.findField('fyj_product_sn_enter__fyj_use_batch').getValue();
        var fyj_use_shelf_value = myForm.findField('fyj_product_sn_enter__fyj_use_shelf').getValue();
        var fyj_batch_select_value = myForm.findField('fyj_product_sn_enter__fyj_batch_select').getValue();
        var fyj_batch_code = myForm.findField('fyj_product_sn_enter__fyj_batch_code');
        var fyj_product_date = myForm.findField('fyj_product_sn_enter__fyj_product_date');
        var fyj_invalid_date = myForm.findField('fyj_product_sn_enter__fyj_invalid_date');
        if (fyj_use_batch_value == '1') {
            fyj_batch_code.setReadOnly(false);
            if (fyj_use_shelf_value == '1' && fyj_batch_select_value != '1') {
                fyj_product_date.setReadOnly(false);
                fyj_invalid_date.setReadOnly(false);
            } else {
                fyj_product_date.setReadOnly(true);
                fyj_invalid_date.setReadOnly(true);
            }
        } else {
            fyj_batch_code.setReadOnly(true);
            fyj_product_date.setReadOnly(true);
            fyj_invalid_date.setReadOnly(true);
        }
    });

    fyj_batch_code.on('change', function (field) {
        var fyj_batch_code_value = myForm.findField('fyj_product_sn_enter__fyj_batch_code').getValue();
        var fyj_product_id_value = myForm.findField('fyj_product_sn_enter__fyj_product_id').getValue();
        var fyj_product_date = myForm.findField('fyj_product_sn_enter__fyj_product_date');
        var fyj_invalid_date = myForm.findField('fyj_product_sn_enter__fyj_invalid_date');
        if (fyj_product_id_value == null || fyj_product_id_value.length <= 0) {
            myForm.findField('fyj_product_sn_enter__fyj_batch_code').setValue('');
            JxHint.alert(jx.project.tip18); //请选择货品
            return false;
        }
        var params = "funid=app_ws&eventcode=getBatchInfo&product_id=" + fyj_product_id_value + "&batch_code=" + fyj_batch_code_value;
        var hdcall = function (data) {

            if (data.is_exist == '1') {
                myForm.findField('fyj_product_sn_enter__fyj_product_date').setValue(new Date(data.fyj_product_date));
                myForm.findField('fyj_product_sn_enter__fyj_invalid_date').setValue(new Date(data.fyj_invalid_date));
                myForm.findField('fyj_product_sn_enter__fyj_batch_select').setValue('1');
                fyj_product_date.setReadOnly(true);
                fyj_invalid_date.setReadOnly(true);
            } else {
                myForm.findField('fyj_product_sn_enter__fyj_batch_select').setValue('0');
                fyj_product_date.setReadOnly(false);
                fyj_invalid_date.setReadOnly(false);
            }
        }

        Request.postRequest(params, hdcall);
    });
};

config.eventcfg = {

    createCode: function () {

        var self = this;
        var myform = this.form;
        var fyj_enter_id = myform.get("fyj_product_sn_enter__fyj_enter_id");
        var params = 'funid=fyj_product_sn_enter&fyj_enter_id=' + fyj_enter_id + '&pagetype=form&eventcode=createCode';

        var endcall = function (data) {
            //重新加载数据
            var subps = self.page.subgrids;
            if (subps == null || subps.length == 0)
                return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(params, endcall);

    }
};
