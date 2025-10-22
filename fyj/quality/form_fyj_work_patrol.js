Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Datafyj_quality_result = Jxstar.findComboData('fyj_quality_result');
	var Dataaudit = Jxstar.findComboData('audit');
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
			title:'生产信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'生产单号', name:'fyj_work_patrol__fyj_work_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							if (this.menu == null) {
								var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_work_order", "layoutPage":"", "sourceField":"fyj_work_order.fyj_work_code", "targetField":"fyj_work_patrol.fyj_work_code", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_patrol.fyj_work_code"};
								this.menu = Jxstar.createComboMenu(this);
								JxSelect.createComboGrid(selcfg, this.menu, 'node_fyj_work_patrol_form');
							}
							this.menu.show(this.el);
						}},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_work_patrol__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'numberfield', fieldLabel:'生产数量', name:'fyj_work_patrol__fyj_work_num', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品编码', name:'fyj_work_patrol__fyj_product_code', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_work_patrol__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'工序名称', name:'fyj_work_patrol__fyj_process_name', readOnly:true, anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_work_patrol__fyj_product_name', readOnly:true, anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_work_patrol__fyj_unit', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'生产部门', name:'fyj_work_patrol__fyj_product_dept', readOnly:true, anchor:'100%', maxLength:50}
				]
			}
			]
		},{
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'检验信息',
			collapsible:false,
			collapsed:false,
			items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'巡检人', name:'fyj_work_patrol__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_work_patrol.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_patrol.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_patrol_form');
						}},
					{xtype:'numberfield', fieldLabel:'合格数量', name:'fyj_work_patrol__fyj_pass_num', defaultval:'0', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'检验结果', name:'fyj_work_patrol__fyj_quality_result', defaultval:'1',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_quality_result
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_quality_result[0][0]}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'质检数量', name:'fyj_work_patrol__fyj_quality_num', defaultval:'0', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'不良数量', name:'fyj_work_patrol__fyj_rejects_num', defaultval:'0', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'良品率(%)', name:'fyj_work_patrol__fyj_pass_rate', defaultval:'100', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'不良率(%)', name:'fyj_work_patrol__fyj_rejects_rate', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_work_patrol__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
		},{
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_work_patrol__fyj_auditing',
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
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_work_patrol__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_work_patrol__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_work_patrol__fyj_product_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单明细id', name:'fyj_work_patrol__fyj_order_det_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_work_patrol__fyj_patrol_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'巡检单号', name:'fyj_work_patrol__fyj_patrol_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_work_patrol__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'订单id', name:'fyj_work_patrol__fyj_order_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_work_patrol__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_work_patrol__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工序编码', name:'fyj_work_patrol__fyj_process_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工序id', name:'fyj_work_patrol__fyj_process_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_work_patrol__fyj_customer_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_work_patrol__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_work_patrol__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_work_patrol__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_work_patrol__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'生产部门id', name:'fyj_work_patrol__fyj_product_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工单id', name:'fyj_work_patrol__fyj_work_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'巡检人id', name:'fyj_work_patrol__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'订单信息',
			collapsible:true,
			collapsed:true,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'订单号', name:'fyj_work_patrol__fyj_order_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_work_patrol__fyj_delivery_date', format:'Y-m-d', anchor:'100%', readOnly:true}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户名称', name:'fyj_work_patrol__fyj_customer_name', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'订单数量', name:'fyj_work_patrol__fyj_order_num', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户订单号', name:'fyj_work_patrol__fyj_customer_order', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'客户编码', name:'fyj_work_patrol__fyj_customer_code', anchor:'100%'}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_work_patrol'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function (formNode) {

	var myForm = formNode.page.getForm();
	var event = formNode.event;
	var page = formNode.page;
	var fyj_quality_num = myForm.findField('fyj_work_patrol__fyj_quality_num');
	var fyj_pass_num = myForm.findField('fyj_work_patrol__fyj_pass_num');
	var fyj_rejects_num = myForm.findField('fyj_work_patrol__fyj_rejects_num');
    var barcode = myForm.findField('fyj_work_patrol__fyj_work_code');

	fyj_quality_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_quality_num').getValue());
		var fyj_work_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_work_num').getValue());
		var fyj_rejects_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_rejects_num').getValue());
		if (fyj_quality_num > fyj_work_num) {
			JxHint.alert(jx.project.tip124); //巡检数量不能大于生产数量，不能执行
			myForm.findField('fyj_work_patrol__fyj_quality_num').setValue('');
			return false;
		}
		var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
		if (fyj_pass_num < 0) {
			JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
			myForm.findField('fyj_work_patrol__fyj_quality_num').setValue('');
			return false;
		}
		myForm.findField('fyj_work_patrol__fyj_pass_num').setValue(fyj_pass_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_rejects_rate').setValue(fyj_rejects_rate);
	});

	fyj_pass_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_quality_num').getValue());
		var fyj_pass_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_pass_num').getValue());
		if (fyj_pass_num > fyj_quality_num) {
			JxHint.alert(jx.project.tip120); //合格数量不能大于质检数量，不能执行
			myForm.findField('fyj_work_patrol__fyj_pass_num').setValue('');
			return false;
		}
		var fyj_rejects_num = fyj_quality_num - fyj_pass_num;
		myForm.findField('fyj_work_patrol__fyj_rejects_num').setValue(fyj_rejects_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_rejects_rate').setValue(fyj_rejects_rate);
	});

	fyj_rejects_num.on('change', function (field) {
		var fyj_quality_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_quality_num').getValue());
		var fyj_rejects_num = parseFloat(myForm.findField('fyj_work_patrol__fyj_rejects_num').getValue());
		if (fyj_rejects_num > fyj_quality_num) {
			JxHint.alert(jx.project.tip121); //不良数量不能大于质检数量，不能执行
			myForm.findField('fyj_work_patrol__fyj_rejects_num').setValue('');
			return false;
		}
		var fyj_pass_num = fyj_quality_num - fyj_rejects_num;
		myForm.findField('fyj_work_patrol__fyj_pass_num').setValue(fyj_pass_num);
		var fyj_pass_rate = (fyj_pass_num / fyj_quality_num) * 100;
		fyj_pass_rate = fyj_pass_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_pass_rate').setValue(fyj_pass_rate);
		var fyj_rejects_rate = (fyj_rejects_num / fyj_quality_num) * 100;
		fyj_rejects_rate = fyj_rejects_rate.toFixed(2);
		myForm.findField('fyj_work_patrol__fyj_rejects_rate').setValue(fyj_rejects_rate);
	});
     
     barcode.on('change', function(event){
        var v_barcode= barcode.getValue(); 
        if(v_barcode&&v_barcode.length>0){
            var params ='funid=fyj_work_patrol&barcode='+v_barcode+'&&pagetype=form&eventcode=pcGetInfo';        
            var endcall =function(data) {
                 myForm.findField('fyj_work_patrol__fyj_work_code').setValue(data.fyj_work_code);
                 myForm.findField('fyj_work_patrol__fyj_order_code').setValue(data.fyj_order_code);
                 myForm.findField('fyj_work_patrol__fyj_customer_name').setValue(data.fyj_customer_name);
                 myForm.findField('fyj_work_patrol__fyj_customer_code').setValue(data.fyj_customer_code);
                 myForm.findField('fyj_work_patrol__fyj_delivery_date').setValue(data.fyj_delivery_date);
                 myForm.findField('fyj_work_patrol__fyj_customer_order').setValue(data.fyj_customer_order);
                 myForm.findField('fyj_work_patrol__fyj_product_code').setValue(data.fyj_product_code);
                 myForm.findField('fyj_work_patrol__fyj_product_name').setValue(data.fyj_product_name);
                 myForm.findField('fyj_work_patrol__fyj_product_size').setValue(data.fyj_product_size);
                 myForm.findField('fyj_work_patrol__fyj_product_type').setValue(data.fyj_product_type);
                 myForm.findField('fyj_work_patrol__fyj_order_num').setValue(data.fyj_order_num);
                 myForm.findField('fyj_work_patrol__fyj_unit').setValue(data.fyj_unit);
                 myForm.findField('fyj_work_patrol__fyj_work_num').setValue(data.fyj_work_num);
                 myForm.findField('fyj_work_patrol__fyj_product_dept').setValue(data.fyj_product_dept);
                 myForm.findField('fyj_work_patrol__fyj_process_code').setValue(data.fyj_process_code);
                 myForm.findField('fyj_work_patrol__fyj_process_name').setValue(data.fyj_process_name);
                 myForm.findField('fyj_work_patrol__fyj_order_id').setValue(data.fyj_order_id);
                 myForm.findField('fyj_work_patrol__fyj_process_id').setValue(data.fyj_process_id);
                 myForm.findField('fyj_work_patrol__fyj_product_id').setValue(data.fyj_product_id);
                 myForm.findField('fyj_work_patrol__fyj_product_deptid').setValue(data.fyj_product_deptid);
                 myForm.findField('fyj_work_patrol__fyj_order_det_id').setValue(data.fyj_order_det_id);
                 myForm.findField('fyj_work_patrol__fyj_customer_id').setValue(data.fyj_customer_id);
                 myForm.findField('fyj_work_patrol__fyj_work_id').setValue(data.fyj_work_id);
            } 
            var errorcall = function(data){
                JxHint.alert(data.message);
                JxUtil.focusFirst(page);
            }
            Request.postRequest(params, endcall,{errorcall:errorcall}); 
        }
         
    }); 
    
    event.on('aftercreate', function(formNode) {
        becreate();
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0) return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    
    event.on('aftersave', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0) return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    
    event.on('initother', function(event) {
		JxUtil.delay(500, function(){
           var mainTab = Jxstar.sysMainTab;  
           var curPage = mainTab.getComponent('fun_fyj_work_patrol').getComponent(0);
           
           JxUtil.focusFirst(page);
        });
    });
    
	event.on('afteraudit', function(event,data) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
		event.refresh();
		var grid = form.myGrid;
		if (grid != null) {
			grid.getStore().reload();
		}
    });
};

﻿config.toolext = function (node, tbar, extItems) {
    var querybarcode = function (tbar, tnode) {
        var getValue = function (name) {
            var obj = tbar.find('name', name)[0];
            if (Ext.isEmpty(obj))
                return '';
            return obj.getValue();
        };
        //获取扫描条码
        var barcode = getValue('fyj_work_code');
        var barcode_txt = Ext.getCmp('fyj_work_code'); // id
        // 请求前清空
        tbar.find('name', 'fyj_work_code')[0].setValue('');
        if (barcode == '') {
            return;
        }
        //获取外键值
        var mainForm = node.page.form;
        var auditing = mainForm.get('fyj_work_patrol__fyj_auditing');
        if (auditing == '1' || auditing == '3') {
            alert("单据已提交，不能执行");
            return;
        }
        var main_id = mainForm.get('fyj_work_patrol__fyj_patrol_id');
        var param = 'funid=fyj_work_patrol&eventcode=pcScanInfo&fyj_patrol_id=' + main_id + '&barcode=' + barcode;
        var endcall = function (data) {
            if (main_id == null || main_id.length == 0) {
				mainForm.findField("fyj_work_patrol__fyj_patrol_id").osetValue(data.fyj_patrol_id);
                delete mainForm.tmpKeyId;
                var store = mainForm.myStore;
                var record = mainForm.myRecord;
                if (store != null) {
                    store.insert(0, record);
                    store.commitChanges();
                }
                //移动表格中的数据
                var grid = mainForm.myGrid;
                if (grid != null) {
                    Jxstar.reload(grid);
                    grid.getSelectionModel().selectFirstRow();
                }

                JxUtil.clearDirty(mainForm);
            }
			mainForm.findField("fyj_work_patrol__fyj_process_id").osetValue(data.fyj_process_id);
            mainForm.findField("fyj_work_patrol__fyj_auditing").osetValue(data.fyj_auditing);
			mainForm.findField("fyj_work_patrol__fyj_patrol_code").osetValue(data.fyj_patrol_code);
			mainForm.findField("fyj_work_patrol__fyj_edit_user").osetValue(data.fyj_edit_user);
			mainForm.findField("fyj_work_patrol__fyj_edit_date").osetValue(data.fyj_edit_date);
			mainForm.findField("fyj_work_patrol__fyj_edit_dept").osetValue(data.fyj_edit_dept);
			mainForm.findField("fyj_work_patrol__fyj_sales_user").osetValue(data.fyj_sales_user);
			mainForm.findField("fyj_work_patrol__fyj_work_code").osetValue(data.fyj_work_code);
			mainForm.findField("fyj_work_patrol__fyj_order_code").osetValue(data.fyj_order_code);
			mainForm.findField("fyj_work_patrol__fyj_customer_name").osetValue(data.fyj_customer_name);
			mainForm.findField("fyj_work_patrol__fyj_delivery_date").osetValue(data.fyj_delivery_date);
			mainForm.findField("fyj_work_patrol__fyj_customer_order").osetValue(data.fyj_customer_order);
			mainForm.findField("fyj_work_patrol__fyj_product_code").osetValue(data.fyj_product_code);
			mainForm.findField("fyj_work_patrol__fyj_product_name").osetValue(data.fyj_product_name);
			mainForm.findField("fyj_work_patrol__fyj_product_size").osetValue(data.fyj_product_size);
			mainForm.findField("fyj_work_patrol__fyj_product_type").osetValue(data.fyj_product_type);
			mainForm.findField("fyj_work_patrol__fyj_order_num").osetValue(data.fyj_order_num);
			mainForm.findField("fyj_work_patrol__fyj_unit").osetValue(data.fyj_unit);
			mainForm.findField("fyj_work_patrol__fyj_work_num").osetValue(data.fyj_work_num);
			mainForm.findField("fyj_work_patrol__fyj_product_dept").osetValue(data.fyj_product_dept);
			mainForm.findField("fyj_work_patrol__fyj_process_code").osetValue(data.fyj_process_code);
			mainForm.findField("fyj_work_patrol__fyj_process_name").osetValue(data.fyj_process_name);
			mainForm.findField("fyj_work_patrol__fyj_quality_num").osetValue(data.fyj_quality_num);
			mainForm.findField("fyj_work_patrol__fyj_pass_num").osetValue(data.fyj_pass_num);
			mainForm.findField("fyj_work_patrol__fyj_rejects_num").osetValue(data.fyj_rejects_num);
			mainForm.findField("fyj_work_patrol__fyj_pass_rate").osetValue(data.fyj_pass_rate);
			mainForm.findField("fyj_work_patrol__fyj_rejects_rate").osetValue(data.fyj_rejects_rate);
			mainForm.findField("fyj_work_patrol__fyj_quality_result").osetValue(data.fyj_quality_result);
			mainForm.findField("fyj_work_patrol__fyj_order_id").osetValue(data.fyj_order_id);
			mainForm.findField("fyj_work_patrol__fyj_product_id").osetValue(data.fyj_product_id);
			mainForm.findField("fyj_work_patrol__fyj_edit_deptid").osetValue(data.fyj_edit_deptid);
			mainForm.findField("fyj_work_patrol__fyj_product_deptid").osetValue(data.fyj_product_deptid);
			mainForm.findField("fyj_work_patrol__fyj_order_det_id").osetValue(data.fyj_order_det_id);
			mainForm.findField("fyj_work_patrol__fyj_customer_id").osetValue(data.fyj_customer_id);
			mainForm.findField("fyj_work_patrol__fyj_work_id").osetValue(data.fyj_work_id);
			mainForm.findField("fyj_work_patrol__fyj_edit_userid").osetValue(data.fyj_edit_userid);
			mainForm.findField("fyj_work_patrol__fyj_sales_userid").osetValue(data.fyj_sales_userid);
            var page = node.page;
            var subps = page.subgrids;
            if (subps == null || subps.length == 0) return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(param, endcall);

    };
    tbar.initialConfig.name = 'jxstar12312312412_tool_qv';
    //这个名称必须要以"_qv"为后缀，否则选择窗口选择不到值
    var items = [{
            xtype: 'tbseparator'
        }, {
            xtype: 'tbtext',
            text: '生产单号:'
        }, {
            xtype: 'textfield',
            fieldLabel: '生产单号',
            id: 'fyj_work_code',
            name: 'fyj_work_code',
            anchor: '94.5%',
            triggerClass: 'x-form-search-trigger',
            maxLength: 10,
            allowBlank: true,
            labelStyle: 'color:#0077FF;',
            editable: false,
            listeners: {
                specialkey: function (f, e) {
                    if (e.getKey() == e.ENTER) {
                        querybarcode(tbar, node);
                    }

                }
            }
        },

    ];
    for (var i = 0; i < items.length; i++) {
        tbar.insert(i + 20, items[i]);
    }
};
	
	return new Jxstar.FormNode(config);
}