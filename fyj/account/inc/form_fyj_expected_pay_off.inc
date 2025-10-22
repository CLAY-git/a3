config.eventcfg = {
    revokeOrder: function (data) {
        var self = this;
        var form = this.form
            var keyid = form.get('fyj_expected_pay_off__fyj_off_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_expected_pay_off__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_expected_pay_off__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_expected_pay_off&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    }
}

config.initpage = function (formNode) {
    var form = formNode.page.getForm();
    var fyj_off_moneytxt = form.findField('fyj_expected_pay_off__fyj_off_money');
    var fyj_zr_moneytxt = form.findField('fyj_expected_pay_off__fyj_zr_money');
    /*var setactually_money = function () {
        var fyj_off_money = form.findField('fyj_expected_pay_off__fyj_off_money').getValue();
        var fyj_zr_money = form.findField('fyj_expected_pay_off__fyj_zr_money').getValue();
        var fyj_toff_money = parseFloat(fyj_off_money) + parseFloat(fyj_zr_money);
        if (fyj_toff_money < 0) {
            JxHint.alert(jx.project.tip46); //折让金额不能大于本次核销金额，不能执行
            form.findField('fyj_expected_pay_off__fyj_toff_money').setValue('');
            return false;
        }
        form.findField('fyj_expected_pay_off__fyj_toff_money').setValue(fyj_toff_money);
    }
    fyj_off_moneytxt.on('change', function (field) {
        setactually_money();
    });
    fyj_zr_moneytxt.on('change', function (field) {
        setactually_money();
    });*/

    var fyj_src_code_fild = form.findField('fyj_expected_pay_off__fyj_src_code');
    fyj_src_code_fild.on('change', function (event) {
        var fyj_src_code = fyj_src_code_fild.getValue();
        if (fyj_src_code && fyj_src_code.length > 0) {
            var fyj_src_id = form.findField('fyj_expected_pay_off__fyj_src_id').getValue();
            var params = 'funid=fyj_expected_pay_off&fyj_src_id=' + fyj_src_id + '&&pagetype=form&eventcode=getInfo';
            var endcall = function (data) {
                var fyj_not_money = data.fyj_not_money;
                form.findField('fyj_expected_pay_off__fyj_not_money').setValue(fyj_not_money);
                form.findField('fyj_expected_pay_off__fyj_off_money').setValue(fyj_not_money);
                var fyj_zr_money = form.findField('fyj_expected_pay_off__fyj_zr_money').getValue();
               // var fyj_toff_money = parseFloat(fyj_not_money) + parseFloat(fyj_zr_money);
                //form.findField('fyj_expected_pay_off__fyj_toff_money').setValue(fyj_toff_money);
            }
            Request.postRequest(params, endcall);
        } else {
            form.findField('fyj_expected_pay_off__fyj_not_money').setValue('0');
            form.findField('fyj_expected_pay_off__fyj_off_money').setValue('0');
            //form.findField('fyj_expected_pay_off__fyj_toff_money').setValue('0');
        }
    });

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
}
