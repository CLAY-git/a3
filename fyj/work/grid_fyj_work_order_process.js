Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_work_state = Jxstar.findComboData('fyj_work_state');
	var Datafyj_process_type = Jxstar.findComboData('fyj_process_type');
	var Datayesno = Jxstar.findComboData('yesno');
	var Datafyj_wage_by = Jxstar.findComboData('fyj_wage_by');

	var cols = [
	{col:{header:'完成状态', width:70, sortable:true, defaultval:'1', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_work_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_work_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_work_state.length; i++) {
				if (Datafyj_work_state[i][0] == value)
					return Datafyj_work_state[i][1];
			}
		}}, field:{name:'fyj_work_order_process__fyj_finish_state',type:'string'}},
	{col:{header:'*加工顺序', width:75, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			decimalPrecision:0, maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatInt()}, field:{name:'fyj_work_order_process__fyj_seq_no',type:'int'}},
	{col:{header:'*工序编码', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_work_order_process__fyj_process_code',type:'string'}},
	{col:{header:'*工序名称', width:187, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_work_order_process__fyj_process_name',type:'string'}},
	{col:{header:'工艺要求', width:169, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_work_order_process__fyj_process_ask',type:'string'}},
	{col:{header:'*加工方式', width:100, sortable:true, hidden:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_process_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_process_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_process_type.length; i++) {
				if (Datafyj_process_type[i][0] == value)
					return Datafyj_process_type[i][1];
			}
		}}, field:{name:'fyj_work_order_process__fyj_process_type',type:'string'}},
	{col:{header:'是否计件', width:100, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_work_order_process__fyj_is_wage',type:'string'}},
	{col:{header:'计件依据', width:100, sortable:true, hidden:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_wage_by
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_wage_by[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_wage_by.length; i++) {
				if (Datafyj_wage_by[i][0] == value)
					return Datafyj_wage_by[i][1];
			}
		}}, field:{name:'fyj_work_order_process__fyj_wage_by',type:'string'}},
	{col:{header:'计件工价', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_wage_price',type:'float'}},
	{col:{header:'默认报工数量', width:100, sortable:true, defaultval:'1', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_bg_num',type:'float'}},
	{col:{header:'委外单价', width:100, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_out_price',type:'float'}},
	{col:{header:'默认供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order_process__fyj_supplier_code',type:'string'}},
	{col:{header:'是否质检', width:100, sortable:true, hidden:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_work_order_process__fyj_is_quality',type:'string'}},
	{col:{header:'质检方案', width:173, sortable:true, hidden:true}, field:{name:'fyj_work_order_process__fyj_quality_case',type:'string'}},
	{col:{header:'默认供应商', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order_process__fyj_supplier_name',type:'string'}},
	{col:{header:'未完成数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_not_num',type:'float'}},
	{col:{header:'已完成数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_yet_num',type:'float'}},
	{col:{header:'待质检数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_process__fyj_quality_num',type:'float'}},
	{col:{header:'备注', width:185, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_work_order_process__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_process__fyj_det_id',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_process__fyj_work_id',type:'string'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_process__fyj_supplier_id',type:'string'}},
	{col:{header:'质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_process__fyj_quality_caseid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_work_order_process'
	};
	
	
	config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
   

    grid.on('beforeedit', function(e) {
        var fyj_process_type = e.record.get('fyj_work_order_process__fyj_process_type');
        if (e.field == 'fyj_work_order_process__fyj_is_wage'||e.field == 'fyj_work_order_process__fyj_wage_by'||e.field == 'fyj_work_order_process__fyj_wage_price'||e.field == 'fyj_work_order_process__fyj_bg_num') {
            if (fyj_process_type != '1'){
                return false;
            }
        }
        if(e.field == 'fyj_work_order_process__fyj_out_price'||e.field == 'fyj_work_order_process__fyj_supplier_name'){
            if(fyj_process_type != '2'){
                return false;
            }
        }
        var fyj_is_wage = e.record.get('fyj_work_order_process__fyj_is_wage');
         if(e.field == 'fyj_work_order_process__fyj_wage_by'||e.field == 'fyj_work_order_process__fyj_wage_price'){
            if(fyj_is_wage != '1'){
                return false;
            }
        }
        var fyj_is_quality = e.record.get('fyj_work_order_process__fyj_is_quality');
         if(e.field == 'fyj_work_order_process__fyj_quality_case'){
            if(fyj_is_quality != '1'){
                return false;
            }
        }
    });
    
    grid.on('afteredit', function (e) {
        var line_num = e.record.data.fyj_work_order_process__fyj_seq_no; //数量
        if (line_num == null || line_num == '' || line_num == 'undefined' || line_num.length == 0) {
            var records = grid.store.data.items;
            var max_index = 0;
            for (var i = 0; i < records.length; i++) {
                var tnum = records[i].data.fyj_work_order_process__fyj_seq_no;
                if (tnum > max_index) {
                    max_index = tnum;
                }
            }
            e.record.set("fyj_work_order_process__fyj_seq_no", max_index + 1);
        }
        if (e.field == 'fyj_work_order_process__fyj_is_wage') {
			var fyj_is_wage = e.record.get('fyj_work_order_process__fyj_is_wage');
			if(fyj_is_wage == '1'){
				var fyj_wage_by = e.record.get('fyj_work_order_process__fyj_wage_by');
				if(!fyj_wage_by||fyj_wage_by.length<=0){
					e.record.set('fyj_work_order_process__fyj_wage_by','1');
				}
			}
        }
    });
	
    grid.on('beforeimport', function (event) {
        console.log("11");
        //this.editSave();
        
    });
};

config.eventcfg = {
    //复制工序	
    copy: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
  		if (!JxUtil.selectone(records)) return;
	    this.createWindow();
	},
	exeCheck: function(form) {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
		var fyj_det_id = records[0].get('fyj_work_order_process__fyj_det_id');
        var num = form.findField('fyj_work_order_process__copy_num').getValue();
        if(num<1){
            JxHint.alert("复制数不能小于1");
            return;
        }
  		//设置请求的参数
		var params = 'funid=fyj_work_order_process&fyj_det_id='+fyj_det_id+'&num='+num+'&pagetype=grid&eventcode=copy';
	    var endcall = function(data) {
		   //重新加载数据
		   self.grid.getStore().reload();
		};
		//发送请求
        //alert(params);
		Request.postRequest(params, endcall);
	},
	createWindow: function() {
		var printForm = new Ext.form.FormPanel({
			id: 'node_asset_copy',
			style: 'padding:20px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
				{xtype:'numberfield', decimalPrecision:1, fieldLabel:'复制记录数', name:'fyj_work_order_process__copy_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'80%', maxLength:22}

			]
		});
				
		//添加缺省值
		var form = printForm.getForm();	
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	'复制记录数',
			layout:'fit',
			width:400,
			height:180,
			resizable: true,
			modal: true,
			closeAction:'close',
			items:[printForm],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exeCheck(form);
					self.grid.getStore().reload();
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	}  	
}
		
	return new Jxstar.GridNode(config);
}