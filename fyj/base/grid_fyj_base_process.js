Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_process_type = Jxstar.findComboData('fyj_process_type');
	var Datayesno = Jxstar.findComboData('yesno');
	var Datafyj_wage_by = Jxstar.findComboData('fyj_wage_by');

	var cols = [
	{col:{header:'*工序编码', width:114, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_base_process__fyj_process_code',type:'string'}},
	{col:{header:'*工序名称', width:149, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_base_process__fyj_process_name',type:'string'}},
	{col:{header:'工艺要求', width:147, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_base_process__fyj_process_ask',type:'string'}},
	{col:{header:'*加工方式', width:121, sortable:true, hidden:true, defaultval:'1', align:'center',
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
		}}, field:{name:'fyj_base_process__fyj_process_type',type:'string'}},
	{col:{header:'是否计件', width:132, sortable:true, defaultval:'0', align:'center',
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
		}}, field:{name:'fyj_base_process__fyj_is_wage',type:'string'}},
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
		}}, field:{name:'fyj_base_process__fyj_wage_by',type:'string'}},
	{col:{header:'计件工价', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_process__fyj_wage_price',type:'float'}},
	{col:{header:'默认报工数量', width:188, sortable:true, defaultval:'1', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_process__fyj_bg_num',type:'float'}},
	{col:{header:'委外单价', width:194, sortable:true, hidden:true, defaultval:'0', align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_process__fyj_out_price',type:'float'}},
	{col:{header:'是否质检', width:117, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_process__fyj_is_quality',type:'string'}},
	{col:{header:'质检方案', width:197, sortable:true, hidden:true}, field:{name:'fyj_base_process__fyj_quality_case',type:'string'}},
	{col:{header:'默认供应商', width:163, sortable:true, hidden:true}, field:{name:'fyj_base_process__fyj_supplier_name',type:'string'}},
	{col:{header:'备注', width:233, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_base_process__fyj_memo',type:'string'}},
	{col:{header:'默认供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_process__fyj_supplier_code',type:'string'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_process__fyj_supplier_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_process__fyj_process_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_base_process__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true}, field:{name:'fyj_base_process__fyj_modify_date',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_process__fyj_modify_userid',type:'string'}},
	{col:{header:'质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_process__fyj_quality_caseid',type:'string'}},
	{col:{header:'方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_process__fyj_quality_casecode',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_base_process'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    grid.on('beforeedit', function (e) {
        var fyj_process_type = e.record.get('fyj_base_process__fyj_process_type');
        if (e.field == 'fyj_base_process__fyj_is_wage' || e.field == 'fyj_base_process__fyj_wage_by' || e.field == 'fyj_base_process__fyj_wage_price' || e.field == 'fyj_base_process__fyj_bg_num') {
            if (fyj_process_type != '1') {
                return false;
            }
        }
        if (e.field == 'fyj_base_process__fyj_out_price' || e.field == 'fyj_base_process__fyj_supplier_name') {
            if (fyj_process_type != '2') {
                return false;
            }
        }
        var fyj_is_wage = e.record.get('fyj_base_process__fyj_is_wage');
        if (e.field == 'fyj_base_process__fyj_wage_by' || e.field == 'fyj_base_process__fyj_wage_price') {
            if (fyj_is_wage != '1') {
                return false;
            }
        }
    });
	
	grid.on('afteredit', function (e) {
        if (e.field == 'fyj_base_process__fyj_is_wage') {
			var fyj_is_wage = e.record.get('fyj_base_process__fyj_is_wage');
			if(fyj_is_wage == '1'){
				var fyj_wage_by = e.record.get('fyj_base_process__fyj_wage_by');
				if(!fyj_wage_by||fyj_wage_by.length<=0){
					e.record.set('fyj_base_process__fyj_wage_by','1');
				}
			}
        }
        
    });

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || Ext.isEmpty(retData.data) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if (retData.destFunId == 'fyj_work_order_process') {
            params = 'funid=fyj_work_order_process&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=impUpProcessData';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
                var mainform = JxUtil.getParentForm(retData.srcgrid);
                console.log(mainform)
            }
            Request.postRequest(params, hdcall);
        }else if(retData.destFunId == 'fyj_process_route_det'){
            params = 'funid=fyj_process_route_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=impUpProcessData';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}