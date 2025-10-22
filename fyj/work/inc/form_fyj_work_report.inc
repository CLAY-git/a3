config.initpage = function (formNode) {
    var form = formNode.page.getForm();
    var event = formNode.event;
    var page = formNode.page;
    var barcode = form.findField('fyj_work_report__fyj_work_code');
    var fyj_process_name = form.findField('fyj_work_report__fyj_process_name');
    barcode.on('change', function (event) {
        var v_barcode = barcode.getValue();
        if (v_barcode && v_barcode.length > 0) {
            var params = 'funid=fyj_work_report&barcode=' + v_barcode + '&&pagetype=form&eventcode=getInfo';
            var endcall = function (data) {
                console.log(data);
                form.findField('fyj_work_report__fyj_work_code').setValue(data.fyj_work_code);
                form.findField('fyj_work_report__fyj_order_code').setValue(data.fyj_order_code);
                form.findField('fyj_work_report__fyj_customer_name').setValue(data.fyj_customer_name);
                form.findField('fyj_work_report__fyj_customer_code').setValue(data.fyj_customer_code);
                form.findField('fyj_work_report__fyj_delivery_date').setValue(data.fyj_delivery_date);
                form.findField('fyj_work_report__fyj_customer_order').setValue(data.fyj_customer_order);
                form.findField('fyj_work_report__fyj_product_code').setValue(data.fyj_product_code);
                form.findField('fyj_work_report__fyj_product_name').setValue(data.fyj_product_name);
                form.findField('fyj_work_report__fyj_product_size').setValue(data.fyj_product_size);
                form.findField('fyj_work_report__fyj_product_type').setValue(data.fyj_product_type);
                form.findField('fyj_work_report__fyj_order_num').setValue(data.fyj_order_num);
                form.findField('fyj_work_report__fyj_unit').setValue(data.fyj_unit);
                form.findField('fyj_work_report__fyj_work_num').setValue(data.fyj_work_num);
                form.findField('fyj_work_report__fyj_report_num').setValue(data.fyj_not_num);
                form.findField('fyj_work_report__fyj_process_code').setValue(data.fyj_process_code);
                form.findField('fyj_work_report__fyj_process_name').setValue(data.fyj_process_name);
                form.findField('fyj_work_report__fyj_not_num').setValue(data.fyj_not_num);
                form.findField('fyj_work_report__fyj_order_det_id').setValue(data.fyj_order_det_id);
                form.findField('fyj_work_report__fyj_customer_id').setValue(data.fyj_customer_id);
                form.findField('fyj_work_report__fyj_product_id').setValue(data.fyj_product_id);
                form.findField('fyj_work_report__fyj_order_id').setValue(data.fyj_order_id);
                form.findField('fyj_work_report__fyj_process_id').setValue(data.fyj_det_id);
                form.findField('fyj_work_report__fyj_work_id').setValue(data.fyj_work_id);
            }
            var errorcall = function (data) {
                JxHint.alert(data.message);
                JxUtil.focusFirst(page);
            }
            Request.postRequest(params, endcall, {
                errorcall: errorcall
            });
        }

    });

    fyj_process_name.on('change', function (event) {
        var v_fyj_process_name = fyj_process_name.getValue();
        if (v_fyj_process_name && v_fyj_process_name.length > 0) {
            JxUtil.delay(100, function () {
                var fyj_process_id = form.findField('fyj_work_report__fyj_process_id').getValue();
                var params = "funid=app_ws&eventcode=getProcessNotNum&fyj_process_id=" + fyj_process_id;
                var endcall = function (data) {
                    form.findField('fyj_work_report__fyj_not_num').setValue(parseFloat(data.fyj_not_num));
                    form.findField('fyj_work_report__fyj_report_num').setValue(parseFloat(data.fyj_not_num));
                }
                Request.postRequest(params, endcall);
            });

        }

    });

    event.on('initother', function (event) {
        JxUtil.delay(500, function () {
            var mainTab = Jxstar.sysMainTab;
            var curPage = mainTab.getComponent('fun_fyj_work_report').getComponent(0);

            JxUtil.focusFirst(page);
        });
    });

    event.on('afteraudit', function (event, data) {
        event.refresh();
        var grid = form.myGrid;
        if (grid != null) {
            grid.getStore().reload();
        }
    });
};
