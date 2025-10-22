Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datayesno = Jxstar.findComboData('yesno');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'基础信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_product_sn_enter__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_product_sn_enter__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_product_sn_enter.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_sn_enter.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_sn_enter_form');
						}},
					{xtype:'numberfield', decimalPrecision:0, fieldLabel:'生成序列号数量', name:'fyj_product_sn_enter__fyj_sn_num', defaultval:'1', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'是否生成RFID标签', name:'fyj_product_sn_enter__fyj_use_rfid', defaultval:'0',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datayesno
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datayesno[0][0]},
					{xtype:'hidden', fieldLabel:'批号选择', name:'fyj_product_sn_enter__fyj_batch_select', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'修改人id', name:'fyj_product_sn_enter__fyj_modify_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'保质期单位', name:'fyj_product_sn_enter__fyj_shelf_unit', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'单号', name:'fyj_product_sn_enter__fyj_enter_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_product_sn_enter__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_product_sn_enter__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_product_sn_enter__fyj_edit_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_product_sn_enter__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'批号管理', name:'fyj_product_sn_enter__fyj_use_batch', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_product_sn_enter__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_product_sn_enter__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_product_sn_enter__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_product_sn_enter__fyj_edit_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_product_sn_enter__fyj_enter_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'保质期', name:'fyj_product_sn_enter__fyj_shelf_life', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'保质期提醒', name:'fyj_product_sn_enter__fyj_use_shelf', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'货品信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'货品编码', name:'fyj_product_sn_enter__fyj_product_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:100, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_product_store", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_product_cfg.fyj_product_code;fyj_product_name;fyj_product_size;fyj_product_type;fyj_store_unit;fyj_product_id;fyj_use_batch;fyj_use_shelf;fyj_shelf_life;fyj_shelf_unit", "targetField":"fyj_product_sn_enter.fyj_product_code;fyj_product_name;fyj_product_size;fyj_product_type;fyj_unit;fyj_product_id;fyj_use_batch;fyj_use_shelf;fyj_shelf_life;fyj_shelf_unit", "whereSql":"fyj_base_product_cfg.fyj_use_sn ='1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_sn_enter.fyj_product_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_sn_enter_form');
						}},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_product_sn_enter__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_product_sn_enter__fyj_product_name', readOnly:true, anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_product_sn_enter__fyj_unit', readOnly:true, anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_product_sn_enter__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_product_sn_enter__fyj_product_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'批号信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'批号', name:'fyj_product_sn_enter__fyj_batch_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('fyj_product_sn_enter', combo, 'node_fyj_product_sn_enter_form');
						}}}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'datefield', fieldLabel:'生产日期', name:'fyj_product_sn_enter__fyj_product_date', format:'Y-m-d', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'datefield', fieldLabel:'失效日期', name:'fyj_product_sn_enter__fyj_invalid_date', format:'Y-m-d', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'其他信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_product_sn_enter__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_product_sn_enter'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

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
	
	return new Jxstar.FormNode(config);
}