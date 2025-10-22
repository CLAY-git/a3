config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    var is_multiunit = myForm.findField('fyj_base_product__fyj_is_multiunit'); //多单位控件
    var use_sn = myForm.findField('fyj_base_product__fyj_use_sn'); //序列号管理控件
    var use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
    var fyj_unit = myForm.findField('fyj_base_product__fyj_unit'); //主单位控件
    var fyj_use_batch = myForm.findField('fyj_base_product__fyj_use_batch'); //批号管理控件
    var fyj_auditing = myForm.findField('fyj_base_product__fyj_auditing'); //状态控件

    var becreate = function () {
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_auditing_value = myForm.findField('fyj_base_product__fyj_auditing').getValue(); //状态控件值

        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理控件
        if (fyj_auditing_value == '0') {
            if (is_multiunit_value == '1') {
                fyj_pur_unit.setReadOnly(false);
                fyj_sales_unit.setReadOnly(false);
                fyj_store_unit.setReadOnly(false);
            }
            if (use_sn_value == '1') {
                fyj_coderule.setReadOnly(false);
            }
            if (fyj_use_batch_value == '1') {
                fyj_use_shelf.setDisabled(false);
            }
            if (use_shelf_value == '1') {
                fyj_shelf_life.setReadOnly(false);
                fyj_shelf_unit.setReadOnly(false);
            }

        }
    }

    event.on('aftercreate', function (formNode) {
        becreate();
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });

    event.on('beforecreate', function (event) {
        becreate();
        var form = formNode.page.getForm();
        var tree = JxUtil.getLayoutTree(formNode.page);
        var selnode = tree.selModel.selNode;
        if (selnode) {
            var attr = selnode.attributes;
            var type_id = attr.id;
            var type_name = attr.text;
            var type_code = attr.fyj_type_code;
            form.findField('fyj_base_product__fyj_type_id').setValue(type_id);
            form.findField('fyj_base_product__fyj_type_code').setValue(type_code);
            form.findField('fyj_base_product__fyj_type_name').setValue(type_name);
        }
    });

    event.on('afteraudit', function (formNode) {
        becreate();
    });

    fyj_unit.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue();
        var fyj_unit_value = myForm.findField('fyj_base_product__fyj_unit').getValue(); //主单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit').getValue();
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit').getValue();
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit').getValue();
        if (fyj_pur_unit != null && fyj_pur_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        }
        if (fyj_sales_unit != null && fyj_sales_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
        }
        if (fyj_store_unit != null && fyj_store_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
        }
    });
    is_multiunit.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var fyj_unit_value = myForm.findField('fyj_base_product__fyj_unit').getValue();
        if (is_multiunit_value == '0') {
            fyj_pur_unit.setReadOnly(true);
            fyj_sales_unit.setReadOnly(true);
            //fyj_store_unit.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        } else {
            fyj_pur_unit.setReadOnly(false);
            fyj_sales_unit.setReadOnly(false);
            //fyj_store_unit.setReadOnly(false);
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        }
    });

    use_sn.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        if (use_sn_value == '0') {
            fyj_coderule.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_coderule').setValue('');
            myForm.findField('fyj_base_product__fyj_rule_code').setValue('');
            myForm.findField('fyj_base_product__fyj_coderule_id').setValue('');
        } else {
            fyj_coderule.setReadOnly(false);
        }
    });

    fyj_use_batch.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        if (fyj_use_batch_value == '0') {
            myForm.findField('fyj_base_product__fyj_use_shelf').osetValue('0');
            myForm.findField('fyj_base_product__fyj_shelf_life').osetValue('');
            myForm.findField('fyj_base_product__fyj_shelf_unit').osetValue('');
            fyj_shelf_life.setReadOnly(true);
            fyj_shelf_unit.setReadOnly(true);
            fyj_use_shelf.setDisabled(true);
        } else {
            fyj_use_shelf.setDisabled(false);
        }
    });

    use_shelf.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        if (use_shelf_value == '0') {
            fyj_shelf_life.setReadOnly(true);
            fyj_shelf_unit.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_shelf_life').setValue('');
            myForm.findField('fyj_base_product__fyj_shelf_unit').setValue('');
        } else {
            fyj_shelf_life.setReadOnly(false);
            fyj_shelf_unit.setReadOnly(false);
        }
    });
};

config.eventcfg = {
    initOther: function () {
        //获取当前表单
        var myForm = this.form;
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_auditing_value = myForm.findField('fyj_base_product__fyj_auditing').getValue(); //状态控件值
        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理控件
        fyj_pur_unit.setReadOnly(true);
        fyj_sales_unit.setReadOnly(true);
        fyj_store_unit.setReadOnly(true);
        fyj_coderule.setReadOnly(true);
        fyj_use_shelf.setDisabled(true);
        fyj_shelf_life.setReadOnly(true);
        fyj_shelf_unit.setReadOnly(true);
        if (fyj_auditing_value == '0') {
            if (is_multiunit_value == '1') {
                fyj_pur_unit.setReadOnly(false);
                fyj_sales_unit.setReadOnly(false);
            }
            if (use_sn_value == '1') {
                fyj_coderule.setReadOnly(false);
            }
            if (fyj_use_batch_value == '1') {
                fyj_use_shelf.setDisabled(false);
            }
            if (use_shelf_value == '1') {
                fyj_shelf_life.setReadOnly(false);
                fyj_shelf_unit.setReadOnly(false);
            }

        }
    },
    revokeOrder: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_base_product__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_base_product__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_base_product&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    disable_product: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=2&keyid=' + keyid;
        var hdcall = function () {
            record.set("fyj_base_product__fyj_enable_state", "2");
            record.commit();
            self.form.loadRecord(record);
            self.initForm();
        }
        Request.postRequest(params, hdcall);
    },
    enable_product: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=1&keyid=' + keyid;
        var hdcall = function () {
            record.set("fyj_base_product__fyj_enable_state", "1");
            record.commit();
            self.form.loadRecord(record);
            self.initForm();
        }
        Request.postRequest(params, hdcall);
    },
    del2: function () {
        var self = this;
        var keyid = self.getPkField().getValue();
        if (keyid == null || keyid.length == 0) {
            JxHint.alert(jx.event.nokey); //当前记录没有主键值，不能操作！
            return;
        }

        if (this.checkAudit(self.audit1, 'del'))
            return;
        if (this.fireEvent('beforedelete', this) == false)
            return;

        //删除提交
        var hdcall = function () {
            //设置请求的参数
            var params = 'funid=' + self.define.nodeid + '&keyid=' + keyid;
            params += '&pagetype=form&eventcode=delete2';

            //删除后要处理的内容
            var endcall = function (data) {
                //清除脏标记，设置最新的原始值
                JxUtil.clearDirty(self.form);
                //删除表格中的数据
                var record = self.form.myRecord;
                if (record != null) {
                    var store = self.form.myStore;
                    if (store != null)
                        store.remove(record);
                }
                //删除记录后新增一条记录
                self.create();

                self.fireEvent('afterdelete', self, data);
            };

            //发送请求
            Request.postRequest(params, endcall);
        };
        //'确定删除当前记录吗？'
        Ext.Msg.confirm(jx.base.hint, jx.project.tip153, function (btn) {
            if (btn == "yes")
                hdcall();
        });
    }

}
